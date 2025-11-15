import '../styles/RecommendationsScreen.css';

function RecommendationsScreen() {
  return (
    <div className="recommendations-screen">
      {/* Recommendations panel */}
      <div className="recommendations-panel">
        <div className="panel-header">
          <h2>Recommended meals</h2>
          <button className="details-button">
            give more details 🎤
          </button>
        </div>

        {/* Cocktail bar recommendation */}
        <div className="recommendation-item">
          <h3>Cocktail bar</h3>
          <p className="item-description">Cocktail sticks</p>
          <p className="item-price">10€</p>
          <p className="item-quantity">⇒ 10 pieces of this</p>
        </div>

        {/* Strawberry mineral water */}
        <div className="recommendation-item">
          <h3>Strawberry mineral water</h3>
          <p className="item-price">5€</p>
          <p className="item-quantity">⇒ 10 bottles</p>
          <button className="order-button">Order</button>
        </div>

        {/* Veggie bar */}
        <div className="recommendation-item">
          <h3>Veggie bar</h3>
          <p className="item-description">Fruit salad</p>
          <p className="item-price">12€</p>
          <p className="item-quantity">5 servings</p>
          <p className="item-description">Orange juice</p>
          <p className="item-price">8€</p>
        </div>
      </div>

      {/* Context note */}
      <div className="context-note">
        <p>⚡ also takes into account</p>
        <ul>
          <li>- customer data</li>
          <li>- prior orders</li>
          <li>- Macro data</li>
          <li>- popular orders and restaurants at this time</li>
        </ul>
      </div>
    </div>
  );
}

export default RecommendationsScreen;
