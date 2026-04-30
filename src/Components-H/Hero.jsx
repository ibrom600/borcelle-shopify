import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const Hero = ({ images }) => {
  return (
    <Swiper spaceBetween={0} slidesPerView={1}>
      {images.map((images, i) => (
        <SwiperSlide key={i}>
          <img src={images.src} alt="" className="s-img" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Hero;
