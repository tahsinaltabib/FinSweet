import React from "react";
import { Container } from "react-bootstrap";
import Ptag from "./../Ptag";
import H3tag from "./../H3tag";
import Image from "./../Image";
import ReadCAsimg from "../../assets/ReadCasestudio.png";
import './readcase.css'

const Radecasestudio = () => {
  return (
    <section className="py-[128px]">
      <Container>
        <div className="flex">
          <div className="mx-auto">
            <Ptag className="font-poppins text-[24px] text-[#282938ba] font-semibold">
              Web design and development
            </Ptag>
            <H3tag className="font-poppins font-semibold text-[48px] w-[525px] pt-[12px] pb-[16px]">
              Finsweet Design case studies
            </H3tag>
            <Ptag className="w-[820px] text-[16px] font-poppins font-semibold pb-[48px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse.
            </Ptag>
            <Image src={ReadCAsimg} />
            <div className="pt-[48px] flex gap-[144px] studio-border">
              <div>
                <Ptag className='font-poppins font-semibold text-[16px] text-[#282938ba]'>Client</Ptag>
                <H3tag className='font-poppins text-[24px] font-medium '>facebook.com</H3tag>
              </div>
              <div>
                <Ptag className='font-poppins font-semibold text-[16px] text-[#282938ba]'>Service</Ptag>
                <H3tag className='font-poppins text-[24px] font-medium '>Product Design</H3tag>
              </div>
                        <div>
                <Ptag className='font-poppins font-semibold text-[16px] text-[#282938ba]'>Deliverable</Ptag>
                <H3tag className='font-poppins text-[24px] font-medium '>UI Screens, UX Flow & Prototype</H3tag>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Radecasestudio;
