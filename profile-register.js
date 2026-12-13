/** @param {FormSubmittedEvent} event */
export default async function (event) {
  let f = event.fields
  let me = event.customer.id
  await nozk.chest.set("prof_name:" + me, f.name)
  await nozk.chest.set("prof_item:" + me, f.item)
  await nozk.chest.set("prof_player:" + me, f.player)
  await nozk.chest.set("prof_zayu:" + me, f.zayu)
}
