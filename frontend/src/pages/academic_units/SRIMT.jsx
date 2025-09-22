import Carousel from "./Carousel";
import Table from "./Table";
import dataList from '../../data/btech.data.json'

export default function SRIMT() {
    return (
        <div className="container-fluid">
            <Carousel
                img1="/images/btech1.jpg"
                img2="/images/btech2.png"
                img3="/images/btech3.jpg"
                title1="SR Institute of Management & Technology"
                title12="Our UG-B.Tech Programme"
                title13="College Code:485"
                title14="Courses: CS,CS(AI),CA(AI & ML),CS (Data Science), EC, EN, AG, ME, BT,CE"
                title2="SR Institute of Management & Technology"
                title22="Our PG-M.Tech Programme"
                title23="College Code:485"
                title24="Courses: Computer Science, Production Engineering (PE)"
                title3="SR Institute of Management & Technology"
                title32="Our UG-B.Voc Programme"
                title33="College Code:485"
                title34="Courses: Automobile Engineering, Software Development"
            />

            <div className="container-fluid text-center text-align-justify">
                <h3 className="fs-2 p-4 mt-3" style={{color:"#3A5A40"}} > About S R Institute of Management and Technology</h3>
                <p>S R Group was started with the establishment of S R Institute of Management and Technology offering B.Tech programme with 4 branches and 240 seats in the year 2009 by the chairman Shri Pawan Singh Chauhan under S R educational Trust and is dedicated to Late Subedar Singh and Late Raj Devi, who inspired their son. Subedar Raj Devi Educational Trust founded in the year 2008 is registered under the society registration act of 1860</p>
            </div>

            <div className="container-fluid text-center">
                <h1 className="fs-1 p-3" style={{color:"#3A5A40"}}>Courses we offer</h1>
                <div className="text-center">
                    <h3 className=" text-start fs-3 p-3" style={{color:"#3A5A40"}}>BTech Programme</h3>
                    <Table dataList={dataList.BTech_Programme}/>
                    <h3 className="text-start fs-3 p-3" style={{color:"#3A5A40"}}>MTech Programme</h3>
                    <Table dataList={dataList.MTech_Programme}/>
                    <h3 className="text-start fs-3 p-3" style={{color:"#3A5A40"}}>BVoc Programme</h3>
                    <Table dataList={dataList.BVoc_Programme}/>
                </div>
            </div>

            <div className="container-fluid p-3 text-center ">
                <h4>For More details, visit our website <a href="https://srimt.co.in">https://srimt.co.in</a></h4>
            </div>
        </div>
    )
}
