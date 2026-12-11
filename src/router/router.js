import { createRouter, createWebHistory } from "vue-router";
import CustomError from "../pages/errors/CustomError.vue";
import PostIndex from "../pages/posts/PostIndex.vue";
import Login from "../pages/auth/Login.vue";
import SignUp from "../pages/users/SignUp.vue";
import PostShow from "../pages/posts/PostShow.vue";

// 경로 연결을 해줌
// 라우팅 정의하는 배열
const routes = [
  {
    path: '/', // 주소에 아무것도 없는 상태면
    redirect: '/posts' // posts로 연결되게 해주는것 
  },

// ----------------------------
// 인증 관련
// ----------------------------
{
  path: '/login',
  component: Login,
},

// ----------------------------
// 유저 관련
// ----------------------------
{
  path: '/sign-up',
  component: SignUp,
},
// ----------------------------
// 게시글 관련
// ----------------------------
  {
    path: '/posts', // 라우팅 경로 설정
    component: PostIndex // 해당 경로로 이동할 때 렌더링할 컴포넌트 지정
  },

  {
    path: '/posts/:id',
    component: PostShow
  }

  ,
// ----------------------------
// 에러 관련
// ----------------------------
  {
    path: "/errors",
    component: CustomError
  },
]

// 라우터 인스턴스 생성
const router = createRouter({
  history: createWebHistory(), // 이전에 어떤 컴포넌트를 실행했는가? 이력을 기록하는?
  // routes: routes,  속성명과 변수명이 같아서 아래처럼 생략가능
  routes,
});

export default router; // 내가 만든 라우터를 다른곳에서 쓰기위해 내보내는것 
// default 옵션은 하나만 내보낼때 사용
