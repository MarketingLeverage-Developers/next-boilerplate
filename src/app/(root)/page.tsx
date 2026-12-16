import ButtonA from '@/ui-kit/src/components/contents/Button/A/ButtonA';
import SwiperA from '@/ui-kit/src/components/contents/Swiper/A/SwiperA';

// 정적 내보내기(output: 'export')로 배포하므로 force-dynamic과 빌드 시점 API 호출을 두지 않는다.
export default function Root() {
    return (
        <div>
            <ButtonA />
            <SwiperA>dd</SwiperA>
        </div>
    );
}
