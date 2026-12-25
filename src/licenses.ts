/**
 * 첫 화면에서 제품 이름 위에 나오는 라이선스 표시.
 * 소스가 공개되는 날 그 제품의 "free"를 "MIT"로 바꾼다. "free"가 하나도 남지 않으면
 * 제품 목록 위의 문장도 소스 공개를 알리는 문장으로 바뀐다.
 * 링크 공유 이미지는 그림 파일이므로 값을 바꾼 뒤 `npm run og`로 다시 만든다.
 */
export const licenses: Record<"devpulse" | "havenVscode" | "codemap" | "ranvier", string> = {
  devpulse: "free",
  havenVscode: "free",
  codemap: "MIT",
  ranvier: "MIT / Apache-2.0",
};

export const allSourceOpen = Object.values(licenses).every((license) => license !== "free");
