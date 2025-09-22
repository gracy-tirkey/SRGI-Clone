import Carousel from "./Carousel";
import Card from "./Card";

export default function SRGS() {
    return (
        <div className="container-fluid">
        <Carousel
        img1="/images/srgs1.avif"
        img2="/images/srgs2.avif"
        img3="/images/srgs3.avif"
        title1="SR Global School Lucknow"
        title12="CBSE Affiliation Number - 2132698"
        title13=""
        title14=""
        title2="SR Global School Lucknow"
        title22="CBSE Affiliation Number - 2132698"
        title23=""
        title24=""
        title3="SR Global School Lucknow"
        title32="CBSE Affiliation Number - 2132698"
        title33=""
        title34=""
        />

        <div className="container-fluid mt-3">
            <h3 className=" text-center fs-1 p-3" style={{ color: "#3A5A40" }}>
            Our Programme
            </h3>
            <div className="row">
                <Card img="https://static.wixstatic.com/media/b7ca63_1849b37f511b45858edb49a0f185f886~mv2.jpg/v1/fill/w_912,h_1101,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/b7ca63_1849b37f511b45858edb49a0f185f886~mv2.jpg" title="Primary Classes" description="The Primary School Programme at SR Global School comprises of Lower and Upper Kindergarten (LKG and UKG) years and Classes I to IV." number="+91-76170-00002,3,4" />
                <Card img="https://static.wixstatic.com/media/b7ca63_767d7f1b4e724f3a86ab3257a9c70899~mv2.jpg/v1/fill/w_912,h_1248,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/b7ca63_767d7f1b4e724f3a86ab3257a9c70899~mv2.jpg" title="Secondary Classes" description="SR Global School is followed by middle school or secondary schooling. The secondary + high school consists of classes from 6th through 12th." number="+91-76170-00002,3,4" />
                <Card img="https://static.wixstatic.com/media/b7ca63_f569d092967f4e519befb01d0f126d3d~mv2.jpg/v1/fill/w_912,h_1248,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/b7ca63_f569d092967f4e519befb01d0f126d3d~mv2.jpg" title="Elementary Classes" description="SR Global provides rich content along with Quality values and ethics with elementary Classes." number="+91-76170-00002,3,4" />
                <Card img="https://static.wixstatic.com/media/b7ca63_545a366b2c83404b9047731d37fcce12~mv2.jpg/v1/fill/w_912,h_1248,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/b7ca63_545a366b2c83404b9047731d37fcce12~mv2.jpg" title="Nursery Classes" description="Looking for the best nursery school for your kids? Look no further. SRGS is the answer to your search for nursery classes." number="+91-76170-00002,3,4" />
            </div>
        </div>
        <div className="container-fluid p-3 text-center ">
                <h4>For More details, visit our website <a href="https://www.srglobalschool.org">https://www.srglobalschool.org</a></h4>
        </div>
        </div>
    );
}
