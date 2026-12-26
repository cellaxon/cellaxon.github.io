/** 제목과 큰 글씨의 문장에서 "VS Code"가 두 줄로 갈라지지 않게 줄바꿈 없는 공백으로 잇는다. */
export function keepTogether(text: string) {
  return text.replaceAll("VS Code", "VS\u00a0Code");
}
