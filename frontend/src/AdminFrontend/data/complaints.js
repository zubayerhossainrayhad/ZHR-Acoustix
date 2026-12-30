const types = [
  [
    'Damaged product',
    /broken|damage|defect|not work|kharap|nosto|vanga|নষ্ট|ভাঙা|খারাপ/i,
    'we are sorry your product has a problem. Please send a photo and your order ID. We will repair or replace it.',
  ],
  [
    'Refund or return',
    /refund|return|ferot|ফেরত/i,
    'we received your return request. Please share your order ID and we will check it.',
  ],
  [
    'Late delivery',
    /\blate\b|delay|not received|deri|pai ?ni|দেরি|পাইনি/i,
    'we are sorry for the delay. Please share your order ID and we will update you today.',
  ],
  [
    'Payment',
    /charge|payment|money|taka|টাকা/i,
    'we will check your payment. Please send the transaction date and order ID.',
  ],
  [
    'Other complaint',
    /problem|complain|bad|wrong|angry|somossa|bhul|সমস্যা|ভুল/i,
    'we are sorry for the trouble. Please tell us your order ID so we can help.',
  ],
];
export function analyse(message) {
  const found =
    types.find(([, words]) => words.test(message.text)) ||
    (message.topic === 'Complaint' && types[4]);
  const body = found ? found[2] : 'thank you for your message. We will reply soon.';
  return { type: found ? found[0] : null, draft: `Dear ${message.name}, ${body}\n\nZHR Acoustix` };
}
