export default function Footer() {
  return (
  <div className="container-fluid  text-white p-4">
    <div className="row p-4 " style={{backgroundColor: "#344E41"}}>
      <div className="col">
        <h3>Useful Links</h3>
        <ul>
          <li>SR Institute of Management & Technology</li>
          <li>SRM Business School</li>
          <li>SRM Ayush Institute Of Medical Sciences</li>
          <li>SR Global School</li>
          <li>SR International & Sports Academy</li>
        </ul>
      </div>
      <div className="col">
        <h3>Contact us</h3>
        <p>NH-24 Sitapur Road, Bakshi Ka Talab, Lucknow-226201</p>
      </div>
      <div className="col">
        <h3>Our Other Units</h3>
        <img src="/images/ipsum.png" alt="ipsum" />
      </div>
    </div>
    <div className="row p-4 " style={{backgroundColor: "#3A5A40"}}>
      <div className="col">
        <p>SR Group Of Institutions, Lucknow © 2017 | All Rights Reserved</p>
      </div>
      <div className="col">
        <p>Designed & Developed by: CS/IT Department SRGI-Lucknow</p>
      </div>
      <div className="col">
        <p>Visitor Count:</p>
        <div className="container-fluid bg-light text-center p-2 fs-2" style={{width:"40%", borderRadius: "25px", color:"gray"}}>00017776</div>
      </div>
    </div>
  </div>
  )
}
