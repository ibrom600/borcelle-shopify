import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const Swiperr = () => {
  return (
    <>
      <div className="bc1 mt-4 p-4">
        <h4 className="mb-4">Related products</h4>

        <Swiper
          breakpoints={{
            540: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            1024: {
              slidesPerView: 6,
              spaceBetween: 20,
            },
          }}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          // autoplay={{
          //   delay: 2500,
          //   disableOnInteraction: false,
          // }}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div>
              <div className="mb-3">
                <img src="/imgs/img.png" alt="" />
              </div>
              <div className="fon">Xiaomi Redmi 8 Original</div>
              <div className="price">$32.00-$40.00</div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
};

export default Swiperr;
