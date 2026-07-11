import "./CardSection.css";
import Grid from "@mui/material/Grid";
import card1 from "../../../assets/cards/shoes-card-8.png";
import card2 from "../../../assets/cards/shoes-card-3.png";
import card3 from "../../../assets/cards/shoes-card-10.png";

function CardSection() {
  return (
    <>
      <div className="card-container">
        <Grid container spacing={2} className="grid-section">
          {/* 1st card  */}
          <Grid size={{ xs: 12, md: 4 }} className="card-grid" data-aos="fade-up" data-aos-delay="100">
              <img src={card1} />

              <div className="card-content">
                <h1>
                  Sneakers That Move With You, Comfortable, Durable, And Always
                  In Style
                </h1>
                <button>Find Your Fix</button>
              </div>
          </Grid>

          {/* 2nd card  */}
          <Grid size={{ xs: 12, md: 4 }} className="card-grid" data-aos="fade-up"  data-aos-delay="200">
            <img src={card2} />
            <div className="card-content">
              <h1>
                SPEZIALN Fresh Drops. Iconic Silhouettes. Sneakers That Speak
                Before You Do.
              </h1>
              <button>Find Your Fix</button>
            </div>
          </Grid>

          {/* 3rd card  */}
          <Grid size={{ xs: 12, md: 4 }} className="card-grid" data-aos="fade-up" data-aos-delay="300">
            <img src={card3} />
            <div className="card-content">
              <h1>STYLE-STACK</h1>
              <button>Find Your Fix</button>
            </div>
          </Grid>
        </Grid>
      </div>
    </>
  );
}

export default CardSection;
