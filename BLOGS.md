# React Compiler 1.0: 더 이상 useMemo와 useCallback을 쓰지 마세요! 🚀

## TL;DR: 왜 이 글을 읽어야 하나요?

2025년 10월 07일, React 팀이 **React Compiler 1.0**을 정식 출시했습니다. 이제 더 이상 `useMemo`, `useCallback`, `React.memo`를 수동으로 작성할 필요가 없습니다. React Compiler가 빌드 타임에 자동으로 컴포넌트를 최적화해줍니다.

**주요 혜택:**
- 🎯 **성능 향상**: 초기 로드 최대 12% 빠름, 특정 인터랙션은 2.5배 향상
- ✨ **코드 간소화**: 메모이제이션 코드 작성 불필요
- 🔄 **하위 호환성**: React 17 이상 모든 버전 지원
- 🤖 **자동 최적화**: 빌드 타임에 자동으로 메모이제이션 적용

이 글에서는 실제 카운터 앱을 세 가지 방식으로 구현하여 React 성능 최적화의 진화 과정을 보여드립니다.

---

## 📚 목차

1. [문제의 시작: 불필요한 리렌더링](#1-문제의-시작-불필요한-리렌더링)
2. [전통적인 해결책: 수동 메모이제이션](#2-전통적인-해결책-수동-메모이제이션)
3. [React Compiler: 자동 최적화의 시대](#3-react-compiler-자동-최적화의-시대)
4. [실전 적용 가이드](#4-실전-적용-가이드)
5. [주의사항: 함수형 업데이트 패턴](#5-주의사항-함수형-업데이트-패턴)
6. [향후 전망과 로드맵](#6-향후-전망과-로드맵)

---

## 1. 문제의 시작: 불필요한 리렌더링

React 애플리케이션에서 가장 흔한 성능 문제는 **불필요한 리렌더링**입니다. 간단한 카운터 앱을 예로 들어보겠습니다.

### 문제 상황: Original 버전

```tsx
// App.tsx
function App() {
  const [count, setCount] = useState(0)

  // ❌ count가 변경될 때마다 새로운 함수 생성
  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleDecrement = () => {
    setCount(count - 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <Count
      count={count}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      onReset={handleReset}
    />
  )
}
```

```tsx
// CountButtons.tsx
function CountButtons({ onIncrement, onDecrement, onReset }: CountButtonsProps) {
  console.log('Rendering CountButtons', new Date().toISOString());
  
  return (
    <div className="flex gap-4 justify-center">
      <button onClick={onIncrement}>+</button>
      <button onClick={onReset}>Reset</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
}
```

### 무엇이 문제일까요?

1. **`count` 상태가 변경될 때마다 `App` 컴포넌트가 리렌더링됩니다.**
2. **핸들러 함수들(`handleIncrement`, `handleDecrement`, `handleReset`)이 매번 새로 생성됩니다.**
3. **`CountButtons` 컴포넌트는 props(함수들)가 변경되었다고 판단하여 불필요하게 리렌더링됩니다.**

콘솔 로그를 확인해보면 버튼을 클릭할 때마다 `CountButtons`가 리렌더링되는 것을 확인할 수 있습니다:

```
Rendering CountButtons 2025-10-15T10:30:45.123Z
Rendering CountButtons 2025-10-15T10:30:46.456Z  // + 버튼 클릭
Rendering CountButtons 2025-10-15T10:30:47.789Z  // + 버튼 클릭
```

**성능 문제**: `CountButtons`는 실제로 버튼 텍스트나 스타일이 변경되지 않았는데도 매번 리렌더링됩니다. 작은 앱에서는 문제가 안 되지만, 복잡한 컴포넌트나 대규모 애플리케이션에서는 심각한 성능 저하를 일으킬 수 있습니다.

---

## 2. 전통적인 해결책: 수동 메모이제이션

React 개발자들은 이 문제를 `React.memo`, `useCallback`, `useMemo`로 해결해왔습니다.

### Memoization 버전

```tsx
// App.tsx
function App() {
  const [count, setCount] = useState(0)
  
  // ✅ useCallback으로 함수 메모이제이션
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1)  // 함수형 업데이트
  }, [])
  
  const handleDecrement = useCallback(() => {
    setCount(prev => prev - 1)
  }, [])
  
  const handleReset = useCallback(() => {
    setCount(0)
  }, [])

  return (
    <Count
      count={count}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      onReset={handleReset}
    />
  )
}
```

```tsx
// CountButtons.tsx
import { memo } from 'react';

function CountButtons({ onIncrement, onDecrement, onReset }: CountButtonsProps) {
  console.log('Rendering CountButtons', new Date().toISOString());
  
  return (
    <div className="flex gap-4 justify-center">
      <button onClick={onIncrement}>+</button>
      <button onClick={onReset}>Reset</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
}

// ✅ React.memo로 컴포넌트 메모이제이션
export default memo(CountButtons);
```

### 최적화 결과

이제 `count`가 변경되어도 `CountButtons`는 리렌더링되지 않습니다:

```
Rendering CountButtons 2025-10-15T10:35:12.123Z  // 초기 렌더링
// + 버튼 클릭해도 로그가 출력되지 않음 ✅
```

### 하지만 문제가 있습니다...

**개발자가 신경써야 할 것들:**
- ❌ `useCallback` 의존성 배열 관리
- ❌ 함수형 업데이트 패턴 이해 필요
- ❌ `React.memo`를 어디에 적용할지 판단
- ❌ 코드 가독성 저하
- ❌ 메모이제이션을 까먹으면 성능 문제 재발

**검색엔진 노출 키워드**: React 성능 최적화, useMemo useCallback 차이, React.memo 사용법, 리렌더링 방지, 함수형 업데이트 패턴

---

## 3. React Compiler: 자동 최적화의 시대

드디어 React Compiler가 등장했습니다! 이제 개발자는 비즈니스 로직에만 집중하고 성능 최적화는 컴파일러에게 맡기세요.

### Compiler 버전: 메모이제이션 코드 없음!

```tsx
// App.tsx
function App() {
  const [count, setCount] = useState(0)

  // ✅ 함수형 업데이트만 사용 (메모이제이션 코드 없음!)
  const handleIncrement = () => {
    setCount(prev => prev + 1)
  }

  const handleDecrement = () => {
    setCount(prev => prev - 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <Count
      count={count}
      onIncrement={handleIncrement}
      onDecrement={handleDecrement}
      onReset={handleReset}
    />
  )
}
```

```tsx
// CountButtons.tsx - React.memo 없음!
function CountButtons({ onIncrement, onDecrement, onReset }: CountButtonsProps) {
  console.log('Rendering CountButtons', new Date().toISOString());
  
  return (
    <div className="flex gap-4 justify-center">
      <button onClick={onIncrement}>+</button>
      <button onClick={onReset}>Reset</button>
      <button onClick={onDecrement}>-</button>
    </div>
  );
}

export default CountButtons;  // memo() 감싸지 않음!
```

### 마법이 일어났습니다! 🎩✨

코드에는 `useCallback`도 `React.memo`도 없지만, 성능은 수동 메모이제이션 버전과 동일합니다:

```
Rendering CountButtons 2025-10-15T10:40:30.123Z  // 초기 렌더링
// + 버튼 클릭해도 로그가 출력되지 않음 ✅
```

### React Compiler의 작동 원리

React Compiler는 빌드 타임에 다음과 같은 작업을 수행합니다:

1. **컴포넌트 분석**: 코드를 분석하여 최적화 가능한 부분 탐지
2. **자동 메모이제이션**: 컴포넌트와 함수를 자동으로 메모이제이션
3. **의존성 추적**: 값의 변경을 추적하여 필요할 때만 재계산
4. **코드 변환**: 최적화된 코드로 변환

**결과물**은 마치 개발자가 수동으로 `useCallback`과 `React.memo`를 적용한 것과 동일합니다.

---

## 4. 실전 적용 가이드

React Compiler를 프로젝트에 적용하는 것은 매우 간단합니다.

### Step 1: 패키지 설치

```powershell
npm install --save-dev --save-exact babel-plugin-react-compiler@latest
npm install --save-dev eslint-plugin-react-hooks@latest
```

### Step 2: Vite 설정 (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react({
    babel: {
      plugins: ['babel-plugin-react-compiler'],
    },
  })],
})
```

### Step 3: ESLint 설정 (`eslint.config.js`)

```javascript
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  {
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: reactHooks.configs.recommended.rules,
  },
]
```

### 완료! 🎉

이제 개발 서버를 재시작하면 React Compiler가 자동으로 적용됩니다.

```powershell
npm run dev
```

### 지원 환경

- **React 버전**: 17, 18, 19 (모두 지원!)
- **빌드 도구**: Vite, Next.js, Remix, Webpack, Expo 등
- **타입스크립트**: 완벽 지원
- **프로덕션 준비**: Meta(Facebook)에서 실제 운영 중

**검색엔진 노출 키워드**: React Compiler 설치, Vite React Compiler 설정, babel-plugin-react-compiler, React 19 Compiler, 리액트 컴파일러 적용 방법

---

## 5. 주의사항: 함수형 업데이트 패턴

React Compiler는 강력하지만, 올바르게 사용하려면 **함수형 업데이트 패턴**을 이해해야 합니다.

### ❌ 잘못된 패턴: 클로저 캡처

```tsx
function App() {
  const [count, setCount] = useState(0)

  // ❌ 문제: count를 클로저로 캡처
  const handleIncrement = () => {
    setCount(count + 1)  // count 값을 직접 참조
  }

  return <CountButtons onIncrement={handleIncrement} />
  // count가 변경될 때마다 handleIncrement가 새로 생성됨!
}
```

**왜 문제일까요?**
- 핸들러 함수가 `count` 값을 **클로저로 캡처**합니다
- `count`가 변경될 때마다 함수가 **새로운 참조값**으로 생성됩니다
- React Compiler의 메모이제이션이 **무효화**됩니다
- 자식 컴포넌트가 불필요하게 리렌더링됩니다

### ✅ 올바른 패턴: 함수형 업데이트

```tsx
function App() {
  const [count, setCount] = useState(0)

  // ✅ 해결: 함수형 업데이트 사용
  const handleIncrement = () => {
    setCount(prev => prev + 1)  // 이전 값을 인자로 받음
  }

  return <CountButtons onIncrement={handleIncrement} />
  // handleIncrement는 React Compiler에 의해 메모이제이션됨!
}
```

**왜 작동할까요?**
- 핸들러 함수가 외부 변수(`count`)에 의존하지 않습니다
- React Compiler가 함수를 안전하게 메모이제이션합니다
- `count`가 변경되어도 함수 참조가 동일하게 유지됩니다
- 자식 컴포넌트의 불필요한 리렌더링이 방지됩니다

### 디버깅 팁: 리렌더링 추적

컴포넌트에 임시 로그를 추가하여 최적화를 확인하세요:

```tsx
function CountButtons({ onIncrement }: Props) {
  console.log('Rendering CountButtons', new Date().toISOString());
  // 이 로그가 클릭할 때마다 출력되면 메모이제이션이 작동하지 않는 것!
  
  return <button onClick={onIncrement}>+</button>
}
```

### Rules of React 준수하기

React Compiler를 효과적으로 사용하려면 [Rules of React](https://react.dev/reference/rules)를 따라야 합니다:

- ✅ 컴포넌트와 훅은 순수 함수여야 함
- ✅ 렌더링 중 Side Effect 금지
- ✅ Props와 State는 불변으로 취급
- ✅ 훅은 최상위에서만 호출

ESLint 플러그인이 이러한 규칙 위반을 자동으로 감지해줍니다.

**검색엔진 노출 키워드**: React 함수형 업데이트, setState 이전값 사용, 클로저 캡처 문제, React Compiler 주의사항, Rules of React

---

## 6. 향후 전망과 로드맵

React Compiler는 이제 시작일 뿐입니다. 앞으로 더 많은 기능과 개선이 예정되어 있습니다.

### 현재 상태 (2025년 10월)

- ✅ **안정화 완료**: v1.0 정식 출시
- ✅ **프로덕션 검증**: Meta의 수많은 서비스에서 운영 중
- ✅ **광범위한 호환성**: React 17+ 지원
- ✅ **주요 프레임워크 지원**: Next.js, Remix, Expo 등

### 커뮤니티 반응

React 커뮤니티는 React Compiler에 대해 매우 긍정적으로 반응하고 있습니다:

> "더 이상 useCallback 의존성 배열 때문에 고민하지 않아도 돼요!"  
> — 프론트엔드 개발자

> "코드가 훨씬 간결해지고 읽기 쉬워졌습니다."  
> — 시니어 React 개발자

> "신규 프로젝트에는 무조건 적용하고 있습니다."  
> — 테크 리드

### 향후 개선 예정 사항

React 팀은 다음과 같은 기능들을 계획하고 있습니다:

1. **더 똑똑한 최적화**
   - 더 복잡한 패턴 자동 감지
   - 성능 프로파일링 기반 최적화
   - 번들 크기 최적화

2. **개발자 경험 향상**
   - 더 나은 에러 메시지
   - 최적화 결과 시각화 도구
   - 성능 분석 리포트

3. **점진적 도입 개선**
   - 레거시 코드와의 호환성 강화
   - 마이그레이션 도구 제공
   - 자동 변환 스크립트

4. **생태계 확장**
   - 더 많은 빌드 도구 지원
   - 서드파티 라이브러리 최적화
   - 커뮤니티 플러그인 생태계

### 지금 시작해야 하는 이유

1. **미래 지향적**: React의 공식 방향성입니다
2. **프로덕션 준비 완료**: 이미 Meta에서 검증되었습니다
3. **점진적 도입 가능**: 기존 프로젝트에 단계적으로 적용 가능합니다
4. **개발 생산성 향상**: 메모이제이션 코드 작성 시간 절약
5. **성능 향상**: 자동 최적화로 더 빠른 앱 제공

### 학습 리소스

더 깊이 학습하고 싶다면 다음 리소스들을 참고하세요:

- [React Compiler 공식 문서](https://react.dev/learn/react-compiler)
- [React Compiler 1.0 발표 블로그](https://react.dev/blog/2025/10/07/react-compiler-1)
- [점진적 도입 가이드](https://react.dev/learn/react-compiler/incremental-adoption)
- [Rules of React](https://react.dev/reference/rules)
- [React 공식 블로그](https://react.dev/blog)

**검색엔진 노출 키워드**: React Compiler 로드맵, React 2025 업데이트, React 미래 기능, React Compiler 학습, React 성능 최적화 미래

---

## 마치며: 성능 최적화의 새로운 시대

React Compiler는 단순한 도구가 아닙니다. 이것은 **React 개발 방식의 패러다임 전환**을 의미합니다.

### Before React Compiler
```tsx
// 개발자가 수동으로 최적화
const memoizedValue = useMemo(() => computeExpensive(a, b), [a, b])
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b])
const MemoizedComponent = memo(ExpensiveComponent)
```

### After React Compiler
```tsx
// 그냥 작성하면 컴파일러가 알아서 최적화
const value = computeExpensive(a, b)
const callback = () => doSomething(a, b)
const Component = ExpensiveComponent
```

### 핵심 메시지

1. **개발자는 비즈니스 로직에 집중하세요**
2. **성능 최적화는 컴파일러에게 맡기세요**
3. **함수형 업데이트 패턴만 기억하세요**
4. **Rules of React를 따르세요**

React Compiler는 여러분의 코드를 더 간결하고, 더 빠르고, 더 유지보수하기 쉽게 만들어줍니다. 

지금 바로 여러분의 프로젝트에 React Compiler를 적용해보세요! 🚀

---

## 실습 프로젝트

이 글에서 소개한 세 가지 버전의 카운터 앱은 GitHub에서 확인할 수 있습니다:

- **Original**: 최적화하지 않은 기본 버전
- **Memoization**: 수동으로 메모이제이션 적용한 버전
- **Compiler**: React Compiler를 사용한 자동 최적화 버전

각 프로젝트를 직접 실행해보고 콘솔 로그를 확인하면서 리렌더링 차이를 체험해보세요!

```powershell
# Original 버전 실행
cd original
npm install
npm run dev

# Memoization 버전 실행
cd ../memoization
npm install
npm run dev

# Compiler 버전 실행
cd ../compiler
npm install
npm run dev
```

---

**태그**: #React #ReactCompiler #성능최적화 #메모이제이션 #useMemo #useCallback #웹개발 #프론트엔드 #JavaScript #TypeScript #Vite

**작성일**: 2025년 10월 15일  
**업데이트**: React Compiler 1.0 정식 출시 기념 (2025년 10월 07일)
