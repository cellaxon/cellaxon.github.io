/**
 * 첫 화면에서 제품 이름 위에 나오는 라이선스 표시.
 * 소스를 아직 공개하지 않은 제품은 "free"로 적고, 공개하는 날 라이선스 이름으로 바꾼다.
 * "free"가 하나도 없으면 제품 목록 위의 문장이 소스 공개를 알리는 문장으로 나온다.
 * 링크 공유 이미지는 그림 파일이므로 값을 바꾼 뒤 `npm run og`로 다시 만든다.
 */
export const licenses: Record<"devpulse" | "havenVscode" | "havenDesktop" | "codemap" | "seogo" | "ranvier", string> = {
  devpulse: "MIT",
  havenVscode: "MIT",
  havenDesktop: "MIT",
  codemap: "MIT",
  seogo: "MIT / Apache-2.0",
  ranvier: "MIT / Apache-2.0",
};

export const allSourceOpen = Object.values(licenses).every((license) => license !== "free");
