/** @param {MenuClickedEvent} event */
export default async function (event) {
  let me = event.customer.id

  let name   = (await nozk.chest.get("prof_name:" + me))   ?? "なし"
  let item   = (await nozk.chest.get("prof_item:" + me))   ?? "なし"
  let player = (await nozk.chest.get("prof_player:" + me))?.name ?? "なし"
  let zayu   = (await nozk.chest.get("prof_zayu:" + me))   ?? "なし"

  await nozk.bell.send({to: me, text: "名前: " + name + " 好きなアイテム: " + item + " 好きなプレイヤー: " + player + " 座右の銘: " + zayu})
}
