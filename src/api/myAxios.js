import axios from "axios";

// axios('http'); 이렇게 안쓰는 이유는 매번 http:// 붙혀주면서 해야해서 번거롭다
const myAxios = axios.create({
  // Axios 호출 시, url 가장 앞에 내가 설정한 값을 접두사로 붙힘
  baseURL: import.meta.env.VITE_API_SERVER_URL,  // 프록시 주소를 쓸려면 baseURL을 비워줘야해서 .env에 값을 비워둠 
// header 셋팅
  headers: {
    'Content-Type' :'application/json', // 어떤 타입으로 보낼지 json 양식으로 보낸다 
  },
  // 크로스 도메인 (서로 다른 도메인)에 요청을 보낼 때 credential(민감한) 정보를 담아서 보낼지 여부를 설정
  // credential 정보 : cookies , Header Authorization 항목 등
  withCredentials: true, // 백엔드 프론트에서 서로 민감한 정보를 전달하겟다 라는 뜻 

});

export default myAxios;
