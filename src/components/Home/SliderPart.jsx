import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import H3tag from "../H3tag";
import Ptag from "../Ptag";
import Image from "../Image";
import sliderimg from "../../assets/sliderimg.png";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";

const SliderPart = () => {
  var settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <section className="py-[128px] slider-section">
      <Container>
        <Row className="g-0">
          <Col lg={4}>
            <div className="slider-heading-main">
              <H3tag className="text-[38px] slider-hading font-poppins font-semibold pb-[16px] w-[350px]">
                What our clients say about us
              </H3tag>
              <Ptag className="text-[16px] font-poppins font-medium w-[400px]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
              </Ptag>
            </div>
          </Col>

          <Col lg={8}>
            <Slider {...settings}>
              <div>
                <H3tag className="font-poppins slide-text text-[32px] font-medium ">
                  "The best agency we’ve worked with so far. They understand our
                  product and are able to add new features with a great focus."
                </H3tag>
                <div className="pt-[38px] slider-img-part flex items-center gap-[14px]">
                  <Image src={sliderimg} />
                  <div>
                    <H3tag className="text-[18px] font-poppins font-medium pb-[3px]">
                      Jenny Wilson
                    </H3tag>
                    <Ptag className="text-[12px] font-poppins font-medium">
                      Vice President
                    </Ptag>
                  </div>
                </div>
              </div>
              <div>
                <H3tag className="font-poppins slide-text text-[32px] font-medium ">
                  "The best agency we’ve worked with so far. They understand our
                  product and are able to add new features with a great focus."
                </H3tag>
                <div className="pt-[38px] slider-img-part flex items-center gap-[14px]">
                  <Image src={sliderimg} />
                  <div>
                    <H3tag className="text-[18px] font-poppins font-medium pb-[3px]">
                      Jenny Wilson
                    </H3tag>
                    <Ptag className="text-[12px] font-poppins font-medium">
                      Vice President
                    </Ptag>
                  </div>
                </div>
              </div>
            </Slider>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SliderPart;
