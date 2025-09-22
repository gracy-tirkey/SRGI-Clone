import Carousel from "./Carousel";
import Card from "./Card";

export default function SRISA() {
    return (
        <div className="container-fluid">
            <Carousel
                img1="/images/srisa1.webp"
                img2="/images/srisa2.webp"
                img3="/images/srisa3.webp"
                title1="SR International School & Sports Academy Lucknow"
                title12=""
                title13=""
                title14=""
                title2="SR International School & Sports Academy Lucknow"
                title22=""
                title23=""
                title24=""
                title3="SR International School & Sports Academy Lucknow"
                title32=""
                title33=""
                title34=""
            />

            <div className="container-fluid">
                <h3 className=" text-start fs-3 p-3" style={{color:"#3A5A40"}}>Our Programme</h3>
                <div className="row">
                    <Card 
                        img="https://static.wixstatic.com/media/b16483_62760407b4b64775bb17ecc00f17c573~mv2.jpg/v1/crop/x_1000,y_0,w_4000,h_4000/fill/w_582,h_582,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/preprimary%20school.jpg"
                        title="BEST PRE-PRIMARY SCHOOL"
                        description="In the Pre-Primary years we will follow a non-formal, flexible, yet structured and planned approach to learning that bears in mind the heterogeneity of the learner and learning styles. Our objective of early childhood education is to foster the child’s holistic development, build upon his/her fine motor skills and encourage sensorial growth."
                        number="+8417000005/6/7"
                    />
                    <Card 
                        img="https://static.wixstatic.com/media/42b764_7db14304ec4b46079144c31dd6b0ec99~mv2.jpg/v1/crop/x_1120,y_0,w_4480,h_4480/fill/w_582,h_582,al_c,q_80,usm_0.66_1.00_0.01,enc_auto/42b764_7db14304ec4b46079144c31dd6b0ec99~mv2.jpg"
                        title="BEST PRIMARY SCHOOL"
                        description="The Primary School is an exciting step for our young learners as it will provide them the foundation upon which their talents might grow. The curriculum drafted for the primary school combines creative and thematic learning units that build on the spirit of exploration and will encourage children to engage their imaginations."
                        number="+8417000005/6/7"
                    />
                    <Card 
                        img="https://static.wixstatic.com/media/b16483_bf9624ec79444841bbf2b027bc053fc7~mv2.jpg/v1/crop/x_1120,y_0,w_4480,h_4480/fill/w_653,h_653,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/best%20middle%20school.jpg"
                        title="BEST MIDDLE SCHOOL"
                        description="As students approach adolescence, they reach their path to maturity and experience a growing sense of responsibility and independence. Our Middle School Programme is structured to meet the developmental and intellectual needs of these young adolescents."
                        number="+8417000005/6/7"
                    />
                    <Card 
                        img="https://static.wixstatic.com/media/b16483_51ca1468407042dfab353d7aee7b4f49~mv2.jpg/v1/crop/x_588,y_0,w_1565,h_1826/fill/w_620,h_723,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/0V4A2987_edited.jpg"
                        title="BEST ICSE SCHOOL"
                        description="The ICSE (Indian Council for Secondary Education) Programme is offered by the Council for the Indian School Certificate Examinations. The programme aims to empower children to become critical thinkers, who with strong academics and career readiness skills can take their learning beyond the school learning environment."
                        number="+8417000005/6/7"
                    />
                </div>
            </div>
            <div className="container-fluid p-3 text-center ">
                <h4>For More details, visit our website <a href="https://www.srisa.in">https://www.srisa.in</a></h4>
            </div>
        </div>
    )
}
