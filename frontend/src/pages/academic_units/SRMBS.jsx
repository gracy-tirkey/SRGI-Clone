import Carousel from "./Carousel";
import Table from "./Table";
import dataList from '../../data/mba.data.json'

export default function SRMBS() {
    return (
        <div className="container-fluid">
            <Carousel
                img1="/images/mba1.jpg"
                img2="/images/mba2.jpg"
                img3="/images/mba3.jpg"
                title1="SRM Business School"
                title12="Our MBA Programme"
                title13="College Code:666"
                title14="Courses: Marketing, Human Resource, Finance, International Business, Information Technology"
                title2="SRM Business School"
                title22="Our iMBA Programme"
                title23="College Code:666"
                title24="Courses: Marketing, Human Resource, Finance, Internation Business, Information Technology"
                title3="SRM Business School"
                title32="Our B.Voc Programme"
                title33="College Code:666"
                title34="Courses: Banking Financial Services & Insurance"
            />

            <div className="container-fluid text-center">
                <h3 className="fs-2 p-4 mt-3" style={{color:"#3A5A40"}} >About SRM Business School</h3>
                <p>SRM BUSINESS SCHOOL is established in 2009. It was vision of Late Shree Subedar Singh father of chairman Mr. Pawan Singh to do such social activity through which future of our country can be enhanced as Late Shree Subedar Singh was a social worker. Following his path, Mr. Pawan Singh Chauhan opened college which is a platform through which he can provide a bright future to the young generation. The architecture provides the students with spacious and airy classrooms & tutorial rooms & computer rooms. The playground also has a huge area for sports events. Other facilities include garden, conference hall, auditorium which gives a feeling of total comfort. All the classrooms are smart, with high-speed data networks and large projection systems for audio and video. The well-designed main classroom comfortably seats in excess of 120 students. Video conferencing capabilities are built in using state-of-the-art audio-visual equipment. SRM BUSINESS SCHOOL provides a culture that puts students first. We are constantly adapting to students needs. Our lecturers ensure that time spent at here is both efficiently and effectively utilized to provide the best possible outcome. We have designed all our courses to enhance your career prospects, enabling you to develop the skills necessary for real success. Success Story – SRIMT SR INSTIUTE OF MANAGEMENT AND TECHNOLOGY (UPTU College Code 485) Established in 2009, is the pioneer in the field of Technology .The location of the Institute’s campus has a vast landscape with greenery around that makes it a perfect place for studies and learning. It is situated only 11 kms from Capital of U.P. The institute endeavors to develop World-Class Technical Leaders who can address the needs of a constantly changing technical scenario in a technical field.</p>
            </div>

            <div className="container-fluid text-center">
                <h3 className="fs-1 p-3" style={{color:"#3A5A40"}} >Courses we offer</h3>
                <div className="text-center">
                    <h3 className="text-start fs-3 p-3" style={{color:"#3A5A40"}}>MBA Programme</h3>
                    <Table dataList={dataList.MBA_Programme}/>
                    <h3 className="text-start fs-3 p-3" style={{color:"#3A5A40"}}>iMBA Programme</h3>
                    <Table dataList={dataList.iMBA_Programme}/>
                    <h3 className="text-start fs-3 p-3" style={{color:"#3A5A40"}}>BVoc Programme</h3>
                    <Table dataList={dataList.BVoc_Programme}/>
                </div>
            </div>

            <div className="container-fluid p-3 text-center ">
                <h4>For More details, visit our website <a href="https://srmbs.in">https://srmbs.in</a></h4>
            </div>
        </div>
    )
}
