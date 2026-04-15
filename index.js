
function record_sale(request) {
  const {item_id, qty} = request.body;
  let quantity = parseInt(qty);

  let item = items.find(item => item.id === item_id);

  item.stock -= quantity;
  item.save();
}


// fixed version----------------------------
function record_sale(request) {
  const { item_id, qty } = request.body

  let quantity = parseInt(qty)
  if (isNaN(quantity) || quantity <= 0) {
    throw new Error("Invalid quantity")
  }

  let item = items.find(item => item.id === item_id)
  if (!item) {
    throw new Error("Item not found")
  }

  if (quantity > item.stock) {
    throw new Error("Not enough stock")
  }

  item.stock -= quantity
  item.save()
}
