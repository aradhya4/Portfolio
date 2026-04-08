import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> details
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in IT</h4>
                <h5>ABES Engineering College, Ghaziabad</h5>
              </div>
              <h3>Oct '23 - Jan '27</h3>
            </div>
            <p>
              Currently pursuing my Bachelor of Technology in Information Technology. 
              Maintaining a CGPA of 8.01 with active participation in technical discussions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class 12th (CBSE)</h4>
                <h5>Ch. Chhabri Dass Public School</h5>
              </div>
              <h3>Jan '22</h3>
            </div>
            <p>
              Completed my senior secondary education with 89.4% passing marks.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class 10th (CBSE)</h4>
                <h5>Ch. Chhabri Dass Public School</h5>
              </div>
              <h3>Jan '20</h3>
            </div>
            <p>
              Completed my secondary education with an excellent score of 95%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
