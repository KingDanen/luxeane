import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

const images = [
  "/images/images16.jpg",
  "/images/images12.jpg",
  "/images/images21.jpg",
  "/images/images18.jpg",
  "/images/images15.jpg",
  "/images/images19.jpg",
  "/images/images20.jpg",
  "/images/images14.jpg",
  "/images/images13.jpg",
  "/images/images17.jpg",
];

export default function Slideshow() {
  return (
    <div className="w-full max-w-full mx-auto mt-6">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500 }}
        loop={true}
        className="rounded-2xl shadow-lg"
      >
        {images.map((img, i) => (
          <SwiperSlide key={i}>
            <img
              src={img}
              alt={`Slide ${i + 1}`}
              className="w-full h-[400px] object-cover rounded-2xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
