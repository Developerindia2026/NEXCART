import "./FeatureSection.css";
import Grid from "@mui/material/Grid";

import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ShieldIcon from "@mui/icons-material/Shield";
import LoopIcon from "@mui/icons-material/Loop";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

function FeatureSection() {
  return (
    <section className="features-container">
      <Grid container spacing={3}>

        {/* Card 1 */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <div className="feature-card">
            <div className="feature-icon-box">
              <LocalShippingIcon className="feature-icon" />
            </div>

            <div className="grid-content-features">
              <h3 className="main-feature-title">
                Free Shipping
              </h3>

              <p className="support-feature-title">
                Free delivery on orders above ₹499.
              </p>
            </div>
          </div>
        </Grid>

        {/* Card 2 */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <div className="feature-card">
            <div className="feature-icon-box">
              <ShieldIcon className="feature-icon" />
            </div>

            <div className="grid-content-features">
              <h3 className="main-feature-title">
                Secure Payment
              </h3>

              <p className="support-feature-title">
                100% encrypted and secure checkout.
              </p>
            </div>
          </div>
        </Grid>

        {/* Card 3 */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <div className="feature-card">
            <div className="feature-icon-box">
              <LoopIcon className="feature-icon" />
            </div>

            <div className="grid-content-features">
              <h3 className="main-feature-title">
                Easy Returns
              </h3>

              <p className="support-feature-title">
                Hassle-free returns within 7 days.
              </p>
            </div>
          </div>
        </Grid>

        {/* Card 4 */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <div className="feature-card">
            <div className="feature-icon-box">
              <SupportAgentIcon className="feature-icon" />
            </div>

            <div className="grid-content-features">
              <h3 className="main-feature-title">
                24×7 Support
              </h3>

              <p className="support-feature-title">
                Our experts are always ready to help.
              </p>
            </div>
          </div>
        </Grid>

      </Grid>
    </section>
  );
}

export default FeatureSection;