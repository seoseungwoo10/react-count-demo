
# Count App (React + Vite + TypeScript + Tailwind)

간단한 카운터 앱 예제입니다. React 19 + TypeScript, Vite로 구성된 프로젝트이며 TailwindCSS로 스타일링 되어 있습니다. 이 저장소는 학습/데모 목적의 작은 컴포넌트 구조를 포함합니다.

## 주요 기능

- 숫자 증가(+), 감소(-), 리셋(Reset) 버튼을 제공하는 단순 카운터
- 컴포넌트 분리로 구성 관리가 쉬움 (`Count`, `CountButton`, `CountDisplay`)
- **React 메모이제이션 최적화 적용**
  - `React.memo`를 사용한 컴포넌트 메모이제이션
  - `useCallback`을 사용한 함수 메모이제이션
  - 불필요한 재렌더링 방지로 성능 최적화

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
	- **메모이제이션**: `useCallback`을 사용하여 핸들러 함수들을 메모이제이션합니다.
	  - 함수형 업데이트 패턴(`prev => prev + 1`)을 사용하여 의존성 배열을 비워도 정상 동작하도록 구현

- `src/components/Count.tsx`:
	- 화면 중앙 정렬 레이아웃 역할을 하며 `CountDisplay` 와 `CountButtons` 를 포함합니다.

- `src/components/CountButton.tsx`:
	- `onIncrement`, `onDecrement`, `onReset` 콜백을 props로 받아 버튼에 연결합니다.
	- TailwindCSS 유틸리티를 사용해 스타일이 적용되어 있습니다.
	- **메모이제이션**: `React.memo`로 감싸서 props가 변경되지 않으면 재렌더링을 방지합니다.

- `src/components/CountDisplay.tsx`:
	- 전달된 `count` 값을 크게 보여주는 단순 표시 컴포넌트입니다.

## 스타일링

- TailwindCSS 유틸리티 클래스를 사용합니다. `tailwind.config.js` 및 `postcss.config.js`가 프로젝트에 포함되어 있습니다.

## 타입스크립트 및 검사

- 프로젝트는 TypeScript로 작성되어 있으며 `tsconfig.json` 및 `tsconfig.app.json`이 포함되어 있습니다.
- `build` 스크립트에 `tsc -b` 가 포함되어 있어 타입체크가 빌드 과정에 포함됩니다.

## React 메모이제이션 최적화

이 프로젝트는 React의 메모이제이션 기법을 활용하여 성능을 최적화했습니다.

### 1. React.memo (컴포넌트 메모이제이션)

`CountButtons` 컴포넌트는 `React.memo`로 감싸져 있어, props가 변경되지 않으면 재렌더링되지 않습니다.

```tsx
import { memo } from 'react';

function CountButtons({ onIncrement, onDecrement, onReset }: CountButtonsProps) {
  // ...
}

export default memo(CountButtons);
```

### 2. useCallback (함수 메모이제이션)

`App.tsx`에서 이벤트 핸들러 함수들을 `useCallback`으로 메모이제이션하여, 매 렌더링마다 새로운 함수가 생성되는 것을 방지합니다.

```tsx
const handleIncrement = useCallback(() => {setCount(prev => prev + 1)}, [])
const handleDecrement = useCallback(() => {setCount(prev => prev - 1)}, [])
const handleReset = useCallback(() => {setCount(0)}, [])
```

### 3. 함수형 업데이트 패턴

`useCallback`의 의존성 배열을 비우면서도 최신 상태값을 참조할 수 있도록 함수형 업데이트 패턴을 사용합니다:
- `setCount(count + 1)` ❌ (클로저 문제 발생)
- `setCount(prev => prev + 1)` ✅ (항상 최신 상태값 참조)

### 메모이제이션 효과 확인

콘솔에서 'Rendering CountButtons' 로그를 확인하면 `CountButtons` 컴포넌트가 불필요하게 재렌더링되지 않는 것을 확인할 수 있습니다.
