/** @param {FormSubmittedEvent} event */
export default async function (event) {
  const me = event.customer.id
  const target = event.fields.target
  if (typeof target !== "object" || target == null) return

  const get = (k) => nozk.chest.get(`prof_${k}:` + target.id)
  const [name, item, player, zayu] = await Promise.all([
    get("name"), get("item"), get("player"), get("zayu"),
  ])

  if (name == null && item == null && player == null && zayu == null) {
    await nozk.bell.send({ to: me, text: target.name + " さんのプロフィールはまだありません" })
    return
  }

  const cut = (s) => {
    const chars = [...s]
    return chars.length <= 80 ? s : chars.slice(0, 79).join("") + "…"
  }
  
  await nozk.bell.send({
    to: me,
    text: cut(" 座右の銘: " + (zayu ?? "なし")),
  })
  await nozk.bell.send({
    to: me,
    text: cut(target.name + " 名前: " + (name ?? "なし")
      + " 好きなアイテム: " + (item ?? "なし")
      + " 好きなプレイヤー: " + (player?.name ?? "なし")),
  })

}
