import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite가 React의 JSX 문법을 처리할 수 있도록 React 플러그인을 적용한다.
export default defineConfig({
  plugins: [react()],

  // GitHub Pages의 저장소 하위 주소에서도 정적 파일 경로가 깨지지 않도록 상대 경로를 사용한다.
  base: './',
});
