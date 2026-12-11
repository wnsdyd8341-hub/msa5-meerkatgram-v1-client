<script setup>
import { onBeforeMount, ref } from 'vue';
import myAxios from '../../api/myAxios';
import { useRoute } from 'vue-router';
import { dateFormatToYYYYMMDDHHmm } from '../../utils/dateFormatter';
import loadFailedImg from '../../assets/common/load-failed.png';

// useRoute는 현재 활성화 된 라우트 정보를 가져올 때 사용 / 세그먼트페이지나 객체에 관한 정보
// useRouter는 페이지 이동관련 동작을 할때 쓰는것 
const route = useRoute();


const post = ref(null); // 객체를 받아와서 null로 하는게 좋음  / ({})로 해도 되긴하지만 좋은 코딩은 아니다 

// e.target은 <img> 
// 함수를 쓸때 아무런 선언을 안하고 정의할때 e를 받아쓰면 객체 그 자체를 가져와준다 
const handleLoadImageError = (e) =>{
  e.target.onerror = null; // 대체 이미지도 실패할 경우 무한루프 방지처리
  e.target.src = loadFailedImg;

}


onBeforeMount(async()=>{
  try {
    const id = route.params.id;
    const response = await myAxios.get(`/api/posts/${id}`); //
    console.log(response);
    post.value = response.data.payload;
    
  } catch (error) {
    console.log(error);
    
  }
})


// }

// Component 생성할 때의 흐름(코드)
// 1. 해당 컴포넌트의 script를 먼저 읽고 준비한다.
// 2. mount 하기위한 template를 먼저 읽고 mount할 준비를 한다.
//    2-1. onBeforeMount() 라이프 사이클 훅이 있다면, 해당 훅을 실행(없으면 통과)
// 3. 해당 template를 mount 한다.

</script>

<template>
  <main class="page">
    <!-- post를 받기전에 먼저 실행해서 에러가 나기 때문에 v-if로 먼저 검증을함 -->
      <article v-if="post" class="post-detail">
        <div class="post-image">
          <img :src="post.image || loadFailedImg" alt="" @error="handleLoadImageError">
        </div>
        <div class="post-body">
          <div class="post-meta">
            <div class="author-box">
              <img :src="post.author.profile || loadFailedImg" alt="" class="avatar" @error="handleLoadImageError">
              <div>
                <span class="post-author">{{ post.author.nickname }}</span>
                <span class="post-date">{{dateFormatToYYYYMMDDHHmm(post.createdAt)}}</span>
                  

              </div>
            </div>  
            <div class="post-actions">
              <div class="like">
                <button class="btn btn-icon">
                  <span class="icon" :class="post.liked? 'icon-heart' : 'icon-heart-outline'" ></span>
                </button>
                <span>{{ post.likeCount }}</span>
              </div>
              <!-- TODO: 로그인 구현 후 유저의 권한에 따라 출력 여부 수정 작업 진행할 것 -->
              <button class="btn btn-icon">
                <span class="icon icon-trash"></span> 
              </button>

            </div>
            
          </div>
          <p class="post-content">{{post.content}}</p>
          <!-- TODO: 코멘트 추가 후 구현하기  -->

        </div>
      </article>
  </main>

</template>


<style scoped>
.post-detail {
  display: grid;
  gap: var(--space-4);
}
.post-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.post-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
.post-author {
  font-weight: 700;
  margin-right: var(--space-2);
}
.post-date {
  font-size: var(--font-size-small);
  color: var(--color-text-sub);
}
.post-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.post-content {
  margin: 0;
  white-space: pre-wrap;
}
.like {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-weight: 700;
}
.like-on {
  color: var(--color-accent);
}
.author-box {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-detail {
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: var(--space-5);
  }
}
</style>
