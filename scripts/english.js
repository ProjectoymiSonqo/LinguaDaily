// 在 Scriptable 裡將此腳本命名為 TOEIC 900。
const vocabulary = [
  ["reimburse", "v.", "報銷；償還", "The company will reimburse you for travel expenses."],
  ["allocate", "v.", "分配；撥出", "We allocated more funds to staff training."],
  ["contingent", "adj.", "取決於…的", "The offer is contingent on a background check."],
  ["waive", "v.", "免除；放棄", "We will waive the fee for early registration."],
  ["discrepancy", "n.", "差異；不一致", "Please report any discrepancies in the invoice."],
  ["prospective", "adj.", "潛在的；未來的", "Prospective tenants can tour the building on Friday."],
  ["comply", "v.", "遵守；符合", "All suppliers must comply with our safety standards."],
  ["expedite", "v.", "加快；促進", "Could you expedite the delivery of our order?"],
  ["tentative", "adj.", "暫定的", "The tentative opening date is May 12."],
  ["eligible", "adj.", "符合資格的", "Part-time staff are eligible for the discount."],
  ["substantial", "adj.", "大量的；重大的", "The upgrade resulted in substantial cost savings."],
  ["consecutive", "adj.", "連續的", "Sales rose for three consecutive quarters."],
  ["feasible", "adj.", "可行的", "Is it feasible to finish by the end of May?"],
  ["procure", "v.", "採購；取得", "The team will procure new office equipment."],
  ["remittance", "n.", "匯款；匯款金額", "Please include your account number with the remittance."],
  ["acknowledge", "v.", "確認收到；承認", "Please acknowledge receipt of this email."],
  ["endorse", "v.", "認可；支持", "The board endorsed the revised proposal."],
  ["consolidate", "v.", "合併；整合", "We plan to consolidate our regional offices."],
  ["outstanding", "adj.", "尚未支付的", "Please settle the outstanding balance by Friday."],
  ["complimentary", "adj.", "免費贈送的", "The hotel offers complimentary breakfast."],
  ["accommodate", "v.", "容納；配合", "The conference room can accommodate 60 guests."],
  ["implement", "v.", "實施；執行", "The new policy will be implemented next month."],
  ["streamline", "v.", "簡化；提高效率", "The software will streamline the approval process."],
  ["withdraw", "v.", "撤回；提領", "The supplier decided to withdraw its bid."],
  ["liability", "n.", "法律責任；負債", "The agreement limits the vendor’s liability."],
  ["inventory", "n.", "庫存；存貨清單", "We check our inventory at the end of each month."],
  ["itinerary", "n.", "行程表", "The revised itinerary includes a factory tour."],
  ["incur", "v.", "招致；產生費用", "Late payments may incur an additional charge."],
  ["adhere", "v.", "遵守；堅持", "Contractors must adhere to the site’s safety rules."],
  ["amend", "v.", "修訂；修改", "Both parties agreed to amend the contract."],
  ["designate", "v.", "指定；指派", "The director designated Mia as the project lead."],
  ["discretion", "n.", "自行決定的權力", "Refunds are issued at the manager’s discretion."],
  ["mandatory", "adj.", "強制的；必須的", "Attendance at the safety briefing is mandatory."],
  ["redeem", "v.", "兌換；使用優惠", "You can redeem this voucher at any branch."],
  ["retain", "v.", "保留；留住", "Please retain a copy of your receipt."],
  ["verify", "v.", "核實；查證", "Please verify your address before placing an order."],
  ["aggregate", "adj.", "總計的；合計的", "Aggregate sales exceeded our annual target."],
  ["delegate", "v.", "委派；授權", "She delegated the scheduling task to her assistant."],
  ["defer", "v.", "延後；推遲", "The committee deferred the vote until Tuesday."],
  ["assess", "v.", "評估", "The survey will help us assess customer satisfaction."],
  ["deduct", "v.", "扣除", "The store deducted the discount from the total."],
  ["discontinue", "v.", "停止；終止供應", "The manufacturer will discontinue this model in June."],
  ["replenish", "v.", "補充；補貨", "Staff replenish the shelves before the store opens."],
  ["exceptional", "adj.", "傑出的；異常的", "The employee received an award for exceptional service."],
  ["renewal", "n.", "續約；更新", "The renewal notice was sent two weeks before the lease expired."],
  ["prerequisite", "n.", "先決條件", "A valid driver’s license is a prerequisite for the position."],
  ["periodically", "adv.", "定期地；不時地", "The equipment is inspected periodically."],
  ["convey", "v.", "傳達；轉達", "Please convey our appreciation to the support team."],
  ["consultation", "n.", "諮詢；商議", "The firm offers a free initial consultation."],
  ["preliminary", "adj.", "初步的", "The preliminary results will be available next week."],
  ["projected", "adj.", "預估的", "Projected revenue for the quarter has increased."],
  ["fluctuate", "v.", "波動；起伏", "Fuel prices tend to fluctuate throughout the year."],
  ["reschedule", "v.", "重新安排時間", "We need to reschedule the interview for Monday."],
  ["subsidiary", "n.", "子公司", "The company opened a subsidiary in Singapore."],
  ["pertinent", "adj.", "相關的；切題的", "Please attach any documents pertinent to the claim."],
  ["authorize", "v.", "授權；核准", "Only the finance director can authorize the payment."],
  ["disclose", "v.", "揭露；公開", "Applicants must disclose any conflicts of interest."],
  ["sufficient", "adj.", "足夠的", "Ensure there is sufficient time for questions."],
  ["comprehensive", "adj.", "全面的；詳盡的", "The report provides a comprehensive overview of the project."],
  ["defective", "adj.", "有瑕疵的", "Defective items may be returned within 30 days."]
];

function wordForDate(date) {
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  const start = Date.UTC(2026, 11, 10) / 86400000;
  const index = ((day - start) % vocabulary.length + vocabulary.length) % vocabulary.length;
  return vocabulary[index];
}

function label(widget, value, font, color, lines = 1) {
  const text = widget.addText(value);
  text.font = font;
  text.textColor = new Color(color);
  text.lineLimit = lines;
  text.minimumScaleFactor = 0.8;
}

function makeWidget(date) {
  const [word, part, meaning, example] = wordForDate(date);
  const widget = new ListWidget();
  const background = new LinearGradient();
  background.colors = [new Color("#10382F"), new Color("#102721")];
  background.locations = [0, 1];
  widget.backgroundGradient = background;
  widget.setPadding(11, 12, 11, 12);
  widget.url = `scriptable:///run?scriptName=${encodeURIComponent(Script.name())}`;
  widget.refreshAfterDate = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

  label(widget, "TOEIC 900 · 今日單字", Font.semiboldSystemFont(10), "#9AE7BD");
  widget.addSpacer();
  label(widget, word, Font.boldSystemFont(21), "#FFFFFF");
  widget.addSpacer(2);
  label(widget, `${part} ${meaning}`, Font.mediumSystemFont(12), "#BCE9D2", 2);
  widget.addSpacer(5);
  label(widget, example, Font.systemFont(10), "#E1F0E7", 3);
  widget.addSpacer();
  return widget;
}

async function showReview(today) {
  const [word, part, meaning, example] = wordForDate(today);
  const review = new Alert();
  review.title = word;
  review.message = example;
  review.addAction("揭曉中文");
  review.addAction("朗讀例句");
  review.addAction("預覽小工具");
  review.addCancelAction("關閉");
  const choice = await review.presentAlert();

  switch (choice) {
    case 0: {
      const answer = new Alert();
      answer.title = `${word} · ${part}`;
      answer.message = `${meaning}\n\n${example}`;
      answer.addAction("完成");
      await answer.presentAlert();
      break;
    }
    case 1:
      await Speech.speak(example, "en-US");
      break;
    case 2:
      await makeWidget(today).presentSmall();
      break;
  }
}

const today = new Date();
if (config.runsInWidget) {
  Script.setWidget(makeWidget(today));
} else {
  await showReview(today);
}
Script.complete();
