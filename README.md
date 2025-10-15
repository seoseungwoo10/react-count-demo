# React Count Demo - React Compiler 1.0 비교 프로젝트

React Compiler 1.0의 성능 최적화 효과를 실제로 비교할 수 있는 데모 프로젝트입니다.

## 📋 프로젝트 개요

이 저장소는 동일한 카운터 앱을 세 가지 방식으로 구현하여 React의 성능 최적화 방법을 비교합니다:

1. **original** - 최적화하지 않은 기본 버전
2. **memoization** - 수동 메모이제이션 적용 버전
3. **compiler** - React Compiler 자동 최적화 버전

## 🎯 각 프로그램 설명

### 1️⃣ Original 폴더
**불필요한 리렌더링이 발생하는 기본 구현**

```tsx
// 문제: count가 변경될 때마다 새로운 함수 생성
const handleIncrement = () => {
  setCount(count + 1)  // 클로저 캡처
}
```

**특징:**
- ❌ `count` 변경 시 핸들러 함수들이 매번 새로 생성됨
- ❌ `CountButtons` 컴포넌트가 불필요하게 리렌더링됨
- ❌ 성능 최적화 없음

**실행 방법:**
```powershell
cd original
npm install
npm run dev
```

---

### 2️⃣ Memoization 폴더
**React.memo와 useCallback을 이용한 수동 최적화**

```tsx
// useCallback으로 함수 메모이제이션
const handleIncrement = useCallback(() => {
  setCount(prev => prev + 1)  // 함수형 업데이트
}, [])

// React.memo로 컴포넌트 메모이제이션
export default memo(CountButtons);
```

**특징:**
- ✅ `useCallback`으로 핸들러 함수 메모이제이션
- ✅ `React.memo`로 컴포넌트 메모이제이션
- ✅ `CountButtons` 컴포넌트가 리렌더링되지 않음
- ⚠️ 개발자가 수동으로 최적화 코드 작성 필요

**실행 방법:**
```powershell
cd memoization
npm install
npm run dev
```

---

### 3️⃣ Compiler 폴더
**React Compiler 1.0을 이용한 자동 최적화**

```tsx
// 메모이제이션 코드 없이 함수형 업데이트만 사용
const handleIncrement = () => {
  setCount(prev => prev + 1)
}

// React.memo 없이 일반 export
export default CountButtons;
```

**특징:**
- ✅ `useCallback`, `React.memo` 등 메모이제이션 코드 불필요
- ✅ React Compiler가 빌드 타임에 자동으로 최적화
- ✅ memoization 버전과 동일한 성능
- ✅ 코드가 간결하고 유지보수 용이
- 🎯 함수형 업데이트 패턴만 준수하면 됨

**설정:**
```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react({
    babel: {
      plugins: ['babel-plugin-react-compiler'],
    },
  })],
})
```

**실행 방법:**
```powershell
cd compiler
npm install
npm run dev
```

## 📊 성능 비교

| 구분 | Original | Memoization | Compiler |
|------|----------|-------------|----------|
| CountButtons 리렌더링 | ❌ 매번 발생 | ✅ 발생 안함 | ✅ 발생 안함 |
| 코드 복잡도 | 낮음 | 높음 | 낮음 |
| 유지보수성 | 보통 | 낮음 | 높음 |
| 성능 | 낮음 | 높음 | 높음 |
| 개발자 작업 | 최소 | 최대 | 최소 |

## 🔍 리렌더링 확인 방법

각 프로젝트의 `CountButtons.tsx` 파일에는 다음과 같은 콘솔 로그가 있습니다:

```tsx
console.log('Rendering CountButtons', new Date().toISOString());
```

개발자 도구의 콘솔을 열고 `+`, `-` 버튼을 클릭하여 로그를 확인해보세요:

- **Original**: 버튼 클릭 시마다 로그 출력 ❌
- **Memoization**: 초기 렌더링 이후 로그 출력 안됨 ✅
- **Compiler**: 초기 렌더링 이후 로그 출력 안됨 ✅

## 🚀 React Compiler 1.0 주요 특징

React Compiler는 2025년 10월 10일 정식 출시된 빌드 타임 자동 최적화 도구입니다.

### 핵심 이점
- 🎯 **자동 메모이제이션**: 수동 작성 불필요
- 📈 **성능 향상**: 초기 로드 12% 빠름, 특정 인터랙션 2.5배 향상
- 🔄 **하위 호환성**: React 17 이상 모든 버전 지원
- 📝 **코드 간소화**: 보일러플레이트 코드 감소

### 요구사항
- 함수형 업데이트 패턴 사용: `setCount(prev => prev + 1)`
- [Rules of React](https://react.dev/reference/rules) 준수
- 컴포넌트와 훅은 순수 함수로 작성

## 📚 상세 문서

더 자세한 내용은 [BLOGS.md](./BLOGS.md) 파일을 참고하세요.

## 🛠️ 기술 스택

- **React 19** - 최신 React 버전
- **TypeScript** - 타입 안정성
- **Vite** - 빠른 빌드 도구
- **Tailwind CSS** - 유틸리티 CSS 프레임워크
- **React Compiler 1.0** - 자동 최적화 도구

## 📖 참고 자료

- [React Compiler 공식 문서](https://react.dev/learn/react-compiler)
- [React Compiler 1.0 발표](https://react.dev/blog/2025/10/07/react-compiler-1)
- [점진적 도입 가이드](https://react.dev/learn/react-compiler/incremental-adoption)
- [Rules of React](https://react.dev/reference/rules)

## 🤝 기여

이 프로젝트는 학습 및 데모 목적으로 제작되었습니다. 개선 사항이나 제안이 있으시면 이슈나 PR을 등록해주세요!

## 📄 라이선스

MIT License

---

**작성일**: 2025년 10월 15일  
**React Compiler 1.0 정식 출시**: 2025년 10월 10일
