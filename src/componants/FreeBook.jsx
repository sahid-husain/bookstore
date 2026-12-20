
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import list from "../../public/list.json";
import Cards from "./Cards";

const FreeBook = () => {
  const filterData = list.filter(
    (data) => data.category === "Free"
  );

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 mt-2 space-y-3">

      <div className="space-y-2">
        <h1 className="font-semibold text-xl">
          Free Offered Books
        </h1>

        <p>
          Explore our collection of free books and improve
          your knowledge.
        </p>
      </div>

      <Swiper
        modules={[ Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          600: {
            slidesPerView: 2,
            spaceBetween: 15,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
        }}
        className="mySwiper"
      >
        {filterData.map((item, index) => (
          <SwiperSlide key={item._id || index}>
            <Cards item={item} />
          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
};

export default FreeBook;
