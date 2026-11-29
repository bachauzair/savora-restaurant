import { supabase } from "./supabase";
import { PlacedOrder, TableReservation, OrderStatus } from "@/types";

export const isSupabaseConfigured = () => {
  return (
    typeof process !== "undefined" &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")
  );
};

export async function syncOrderToSupabase(order: PlacedOrder) {
  if (!isSupabaseConfigured()) {
    // Graceful offline/demo fallback
    return { success: true, mode: "demo_local" };
  }

  try {
    const { data: orderData, error: orderErr } = await supabase
      .from("orders")
      .insert({
        reference: order.reference,
        customer_name: order.customerName,
        customer_email: order.customerEmail,
        customer_phone: order.customerPhone,
        order_type: order.orderType,
        address: order.address,
        table_number: order.tableNumber,
        subtotal: order.subtotal,
        discount: order.discount,
        coupon_code: order.couponCode,
        delivery_fee: order.delivery,
        tax: order.tax,
        total: order.total,
        payment_method: order.paymentMethod,
        payment_status: order.paymentStatus,
        notes: order.notes,
        status: order.status,
        estimated_minutes: order.estimatedMinutes,
      })
      .select()
      .single();

    if (orderErr) throw orderErr;

    if (order.items && order.items.length > 0 && orderData) {
      const itemsPayload = order.items.map((item) => ({
        order_id: orderData.id,
        menu_item_id: item.menuItemId,
        name: item.name,
        base_price: item.basePrice,
        unit_price: item.price,
        quantity: item.quantity,
        customizations: item.customizations || [],
        special_instructions: item.specialInstructions,
      }));

      const { error: itemsErr } = await supabase
        .from("order_items")
        .insert(itemsPayload);

      if (itemsErr) console.warn("Supabase order_items insert:", itemsErr);
    }

    return { success: true, mode: "supabase_live" };
  } catch (error) {
    console.warn("Supabase sync fallback to local store:", error);
    return { success: false, mode: "demo_local", error };
  }
}

export async function syncReservationToSupabase(res: TableReservation) {
  if (!isSupabaseConfigured()) {
    return { success: true, mode: "demo_local" };
  }

  try {
    const { error } = await supabase.from("reservations").insert({
      reference: res.reference,
      name: res.name,
      email: res.email,
      phone: res.phone,
      reservation_date: res.date,
      reservation_time: res.time,
      guests: res.guests,
      seating_area: res.seatingArea,
      occasion: res.occasion,
      special_requests: res.specialRequests,
      status: res.status,
    });

    if (error) throw error;
    return { success: true, mode: "supabase_live" };
  } catch (error) {
    console.warn("Supabase reservation sync fallback:", error);
    return { success: false, mode: "demo_local", error };
  }
}

export async function updateOrderStatusInSupabase(reference: string, status: OrderStatus) {
  if (!isSupabaseConfigured()) return { success: true };

  try {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("reference", reference);

    if (error) throw error;
    return { success: true };
  } catch (error) {
    console.warn("Supabase order status update:", error);
    return { success: false, error };
  }
}
