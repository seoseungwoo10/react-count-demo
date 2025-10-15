
# Count App (React + Vite + TypeScript + Tailwind)

간단한 카운터 앱 예제입니다. React 19 + TypeScript, Vite로 구성된 프로젝트이며 TailwindCSS로 스타일링 되어 있습니다. 이 저장소는 학습/데모 목적의 작은 컴포넌트 구조를 포함합니다.

## 주요 기능

- 숫자 증가(+), 감소(-), 리셋(Reset) 버튼을 제공하는 단순 카운터
- 컴포넌트 분리로 구성 관리가 쉬움 (`Count`, `CountButton`, `CountDisplay`)
- **React Compiler 1.0** 적용으로 자동 메모이제이션 최적화

## 요구사항

- Node.js (권장 LTS 버전)
- npm (또는 pnpm/yarn — README 예시는 npm 기준)

## 설치 및 실행

다음 명령은 PowerShell (`pwsh`) 환경에서 실행하도록 예시를 제공합니다.

1) 의존성 설치

```powershell
npm install
```

2) 개발 서버 실행 (Vite)

```powershell
npm run dev
```

3) 프로덕션 빌드

```powershell
npm run build
```

4) 빌드된 결과 미리보기

```powershell
npm run preview
```

주의: 위 스크립트들은 `package.json`에 정의되어 있습니다. 프로젝트를 처음 열면 `npm install`로 의존성을 먼저 설치하세요.

## package.json 주요 스크립트

- `dev` : Vite 개발 서버 시작 (`vite`)
- `build` : TypeScript 빌드( `tsc -b` ) 후 Vite로 번들링 (`vite build`)
- `preview` : 로컬에서 빌드 결과 미리보기 (`vite preview`)
- `lint` : ESLint 검사 (`eslint .`)

## 폴더 구조(주요 파일)

```
.
├─ index.html
├─ package.json
├─ vite.config.ts
├─ src
│  ├─ main.tsx        # React 진입점
│  ├─ App.tsx         # 상태와 핸들러를 관리하는 루트 컴포넌트
│  ├─ index.css
│  ├─ App.css
│  └─ components
│     ├─ Count.tsx        # 화면 레이아웃 컴포넌트 (CountDisplay + CountButtons 포함)
│     ├─ CountButton.tsx  # 증가/감소/리셋 버튼 그룹
│     └─ CountDisplay.tsx # 숫자 표시 컴포넌트
```

## 주요 컴포넌트 설명

- `src/App.tsx`:
	- 로컬 상태 `count`(useState) 를 가지고 있으며 증가/감소/리셋 핸들러를 정의합니다.
	- `Count` 컴포넌트에 현재 값과 핸들러들을 전달합니다.

- `src/components/Count.tsx`:
	- 화면 중앙 정렬 레이아웃 역할을 하며 `CountDisplay` 와 `CountButtons` 를 포함합니다.

- `src/components/CountButton.tsx`:
	- `onIncrement`, `onDecrement`, `onReset` 콜백을 props로 받아 버튼에 연결합니다.
	- TailwindCSS 유틸리티를 사용해 스타일이 적용되어 있습니다.

- `src/components/CountDisplay.tsx`:
	- 전달된 `count` 값을 크게 보여주는 단순 표시 컴포넌트입니다.

## 스타일링

- TailwindCSS 유틸리티 클래스를 사용합니다. `tailwind.config.js` 및 `postcss.config.js`가 프로젝트에 포함되어 있습니다.

## 타입스크립트 및 검사

- 프로젝트는 TypeScript로 작성되어 있으며 `tsconfig.json` 및 `tsconfig.app.json`이 포함되어 있습니다.
- `build` 스크립트에 `tsc -b` 가 포함되어 있어 타입체크가 빌드 과정에 포함됩니다.

## React Compiler 적용

이 프로젝트는 **React Compiler v1.0**을 적용하여 자동 메모이제이션 최적화를 활용합니다.


### React Compiler란?

React Compiler는 빌드 타임에 React 컴포넌트와 훅을 자동으로 최적화하는 도구입니다. 개발자가 `useMemo`, `useCallback`, `React.memo`를 수동으로 작성하지 않아도 컴파일러가 자동으로 메모이제이션을 적용합니다.

### 주요 이점

- **자동 최적화**: 컴포넌트와 훅이 자동으로 메모이제이션되어 불필요한 리렌더링 감소
- **성능 향상**: 초기 로드 및 페이지 네비게이션 속도가 최대 12% 향상, 특정 인터랙션은 2.5배 이상 빠름
- **코드 간소화**: 수동 메모이제이션 코드 작성 불필요
- **React 17+ 호환**: React 17 이상 모든 버전에서 사용 가능

### 설정 내용

#### 1. 패키지 설치

* package.json 

```json
{
  "devDependencies": {
    "babel-plugin-react-compiler": "1.0.0",
    "eslint-plugin-react-hooks": "^7.0.0"
  }
}
```

* install 방법 

```bash
npm install --save-dev --save-exact babel-plugin-react-compiler@latest
npm install --save-dev eslint-plugin-react-hooks@latest
```

#### 2. Vite 설정 (`vite.config.ts`)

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

#### 3. ESLint 설정 (`eslint.config.js`)

React Compiler는 향상된 린트 규칙을 제공합니다. 이 프로젝트는 `eslint-plugin-react-hooks`의 `recommended` 프리셋을 사용합니다:

```javascript
import reactHooks from 'eslint-plugin-react-hooks'

export default defineConfig([
  {
    extends: [
      reactHooks.configs.flat.recommended,
    ],
  },
])
```

### Rules of React

React Compiler를 효과적으로 사용하려면 [Rules of React](https://react.dev/reference/rules)를 준수해야 합니다:

- 컴포넌트와 훅은 순수 함수여야 함
- 렌더링 중 Side Effect 금지 (setState 호출, DOM 조작 등)
- Props와 State는 불변으로 취급
- 훅은 최상위에서만 호출

ESLint 린트 규칙이 이러한 규칙 위반을 자동으로 감지합니다.

### ⚠️ 중요 주의사항: 메모이제이션과 Props 변경

React Compiler는 컴포넌트 내부를 자동으로 메모이제이션하지만, **props가 변경되면 여전히 리렌더링이 발생**합니다. 다음과 같은 실수를 주의하세요:

#### ❌ 잘못된 예시 - 클로저 캡처로 인한 불필요한 리렌더링

```tsx
function App() {
  const [count, setCount] = useState(0)

  // 문제: count가 변경될 때마다 새로운 함수가 생성됨
  const handleIncrement = () => {
    setCount(count + 1)  // count를 클로저로 캡처
  }

  return <ChildComponent onIncrement={handleIncrement} />
  // count가 바뀔 때마다 handleIncrement가 새로 생성되어
  // ChildComponent가 매번 리렌더링됨!
}
```

**문제점:**
- `count` 상태가 변경될 때마다 `App` 컴포넌트 리렌더링
- 핸들러 함수가 `count` 값을 클로저로 캡처하므로 매번 **새로운 참조값**으로 생성
- 자식 컴포넌트는 props(함수)가 변경되었으므로 불필요하게 리렌더링
- React Compiler의 메모이제이션이 무효화됨

#### ✅ 올바른 예시 - 함수형 업데이트 사용

```tsx
function App() {
  const [count, setCount] = useState(0)

  // 해결: 함수형 업데이트로 count 의존성 제거
  const handleIncrement = () => {
    setCount(prev => prev + 1)  // 이전 값을 인자로 받음
  }

  return <ChildComponent onIncrement={handleIncrement} />
  // handleIncrement는 React Compiler에 의해 메모이제이션됨
  // count가 바뀌어도 함수 참조가 동일하므로 ChildComponent 리렌더링 안 됨!
}
```

**장점:**
- 핸들러 함수가 state에 의존하지 않음
- React Compiler가 핸들러를 자동으로 메모이제이션
- state 변경 시에도 핸들러 참조가 동일하게 유지
- 자식 컴포넌트의 불필요한 리렌더링 방지

#### 핵심 원칙

1. **함수형 업데이트 사용**: `setState(prev => prev + 1)` 형태로 이전 값을 사용
2. **외부 변수 참조 최소화**: 핸들러 함수 내에서 클로저로 state/props 캡처를 피하기
3. **의존성 제거**: 가능한 한 함수가 외부 변수에 의존하지 않도록 작성
4. **콘솔 로그로 검증**: 개발 중에 `console.log`를 추가하여 리렌더링 여부 확인

#### 디버깅 팁

자식 컴포넌트에 임시 로그를 추가하여 리렌더링을 추적할 수 있습니다:

```tsx
function ChildComponent({ onIncrement }) {
  console.log('Rendering ChildComponent', new Date().toISOString())
  // 이 로그가 클릭할 때마다 출력되면 메모이제이션이 작동하지 않는 것
  return <button onClick={onIncrement}>+</button>
}
```

### 참고 자료

- [React Compiler 공식 문서](https://react.dev/learn/react-compiler)
- [React Compiler 1.0 발표](https://react.dev/blog/2025/10/07/react-compiler-1)
- [점진적 도입 가이드](https://react.dev/learn/react-compiler/incremental-adoption)

---
