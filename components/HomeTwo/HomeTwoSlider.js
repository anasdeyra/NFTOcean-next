import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
// import "./styles.css";
import SliderHorizontalItem from "./HomeSlider/SliderHorizontalItem";
import SliderVerticalItem from "./HomeSlider/SliderVerticalItem";
import { Autoplay } from "swiper";
import { useState, useEffect } from "react";
import axios from "axios";

const HomeTwoSlider = () => {
  const [Sliders, setSliders] = useState([
    {
      by: "Cris Cyborg",
      title: "Crypto Monkey Starpleade",
      image: "/images/hero/hero-two-featured.png",
      thumbImg: "/images/hero/thumb-sm-two.png",
      price: 0.074,
    },
    {
      by: "Cris Cyborg",
      title: "Crypto Monkey Starpleade",
      image: "/images/hero/hero-two-featured2.jpg",
      thumbImg: "/images/hero/thumb-sm-one.png",
      price: 0.074,
    },
    {
      by: "Cris Cyborg",
      title: "Crypto Monkey Starpleade",
      image: "/images/hero/hero-two-featured3.jpg",
      thumbImg: "/images/hero/thumb-sm-three.png",
      price: 0.074,
    },
    {
      by: "Cris Cyborg",
      title: "Crypto Monkey Starpleade",
      image: "/images/hero/hero-two-featured4.jpg",
      thumbImg: "/images/hero/thumb-sm-four.png",
      price: 0.074,
    },
    {
      by: "Cris Cyborg",
      title: "Crypto Monkey Starpleade",
      image: "/images/hero/hero-two-featured5.jpg",
      thumbImg: "/images/hero/thumb-sm-five.png",
      price: 0.074,
    },
  ]);

  const getNfts = () => {
    axios.get("/api/getFeaturedNFTs").then(({ data }) => {
      const formatedData = data.map(
        ({ user, name, image, address, price }) => ({
          price,
          title: name,
          by: user.name,
          image,
          thumbImg: image,
          address,
          userAddress: user.address,
        })
      );
      setSliders(formatedData);
    });
  };

  useEffect(() => {
    let all_thumb = document.querySelectorAll("#sws_thumb .spr_slide");
    all_thumb[0].classList.add("swiper-slide-active");
    getNfts();
  }, []);

  function ThumbIndexChange(e) {
    let all_thumb = document.querySelectorAll("#sws_thumb .spr_slide");
    all_thumb.forEach((sld) => {
      sld.classList.remove("swiper-slide-active");
      all_thumb[e.activeIndex].classList.add("swiper-slide-active");
    });
  }

  return (
    <div className="hero_style__two bg-body-2 pt-60 pb-60">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-9 mx-0">
            <div className="hero_slider__two">
              <Swiper
                spaceBetween={0}
                modules={[Autoplay]}
                centeredSlides={true}
                speed={10}
                autoplay={{
                  delay: 3000,
                }}
                onActiveIndexChange={ThumbIndexChange}
              >
                {Sliders.map((item, i) => {
                  return (
                    <SwiperSlide key={i}>
                      <SliderHorizontalItem
                        by={item.by}
                        title={item.title}
                        image={item.image}
                        price={item.price}
                        address={item.address}
                        userAddress={item.userAddress}
                      />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>

          <div className="col-lg-3">
            <div className="swiper hero_thumbs__two" id="sws_thumb">
              {/* <button onClick={TestState}>Test</button> */}

              {Sliders.map((slide, i) => {
                return (
                  <div className="swiper-slide spr_slide" key={i}>
                    <SliderVerticalItem
                      image={slide.thumbImg}
                      by={slide.by}
                      title={slide.title}
                      price={slide.price}
                      address={slide.address}
                      userAddress={slide.userAddress}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomeTwoSlider;
