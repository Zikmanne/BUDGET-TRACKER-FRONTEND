import "../../styles/MyPlan.css";

export default function MyPlan() {
  return (
    <div className="myPlan-page">
      <h1>My Plan</h1>
      <p>
        Chart your actions. Everything moves you close to your{" "}
        <small>goals</small>
      </p>

      <div className="myPlan-income-display">
        <div className="display-amount">
          <span className="display-label">Budgeted Income</span>
          <span className="display-value">
            {" "}
            <small>₦</small>500,000
          </span>
        </div>

        <span className="dividing-line"></span>

        <div className="display-stats">
          <div className="stats">
            <span>Balance</span>
            <span> ₦500,000.00</span>
          </div>

          <div className="stats">
            <span>Spent So Far</span>
            <span> ₦0</span>
          </div>

          <div className="stats">
            <span>% Spend</span>
            <span>0%</span>
          </div>
        </div>

        <p>Track your spending and stay on top of your budget.</p>
      </div>

      <div className="myPlan-categories">
        <h3>Budget Per Category</h3>

        <div className="categories-summary">
          <span>Feeding</span>
          <span>₦3,700 / ₦75,000</span>
        </div>

        <span className="dividing-category-line1"></span>
        <span className="category-left">₦71,300 left</span>

        <div className="categories-summary">
          <span>Transportation</span>
          <span>₦8,000 / ₦90,000</span>
        </div>

        <span className="dividing-category-line2"></span>
        <span className="category-left">₦82,000 left</span>

        <div className="categories-summary">
          <span>Internet</span>
          <span>₦3,500 / ₦30,000</span>
        </div>

        <span className="dividing-category-line3"></span>
        <span className="category-left">₦26,500 left</span>

        <div className="categories-summary">
          <span>Housing Support</span>
          <span>₦8,000 / ₦45,000</span>
        </div>

        <span className="dividing-category-line4"></span>
        <span className="category-left">₦37,000 left</span>

        <div className="categories-summary">
          <span>Personal Care</span>
          <span>₦7,000 / ₦35,000</span>
        </div>

        <span className="dividing-category-line5"></span>
        <span className="category-left">₦28,000 left</span>
      </div>

      <div className="myPlan-log">
        <h3>Log an Expense</h3>

        <div className="Log-Expense">
          <div className="log-expense-category">
            <label htmlFor="expense-category">Category</label>
            <select id="expense-category" name="expense-category">
              <option value="feeding">Feeding</option>
              <option value="transport">Transport</option>
              <option value="internet">Internet</option>
              <option value="groceries">Groceries</option>
              <option value="personal-care">Personal Care</option>
            </select>
          </div>

          <div className="log-expense-amount">
            <span className="log-expense-amount-input"> Amount(₦)</span>
            <input className="log-expense-input" type="text" placeholder="0.00" />
          </div>

          <div className= "log-expense-date">
            <span className="log-expense-date-input">Date</span>
            <input className="log-expense-input" type="date"/>
            
          </div>

        </div >

        <div className="log-expense-description">
            <span>Description</span>
            <input className="description" type="text" placeholder="e.g Groceries at the market"/>
        </div>


        <button>Add expense</button>

      </div>

      <div className="myPlan-expense-history">

        <h3>This month's expenses</h3>

        <table>
          <thead>
            <tr>
              <th> DATE </th>
              <th> DESCRIPTION </th>
              <th> CATEGORY </th>
              <th> AMOUNT </th>
            </tr>
          </thead>
          <tbody>
          <tr>
            <td>11 Nov 2026</td>
            <td>Rice and Beans</td>
            <td>Feeding</td>
            <td>₦3,700</td>
          </tr>

          <tr>
            <td>11 Nov 2026</td>
            <td>Tues T-Fare</td>
            <td>Transportation</td>
            <td>₦8,000</td>
          </tr>

          <tr>
           <td>11 Nov 2026</td>
            <td>Tues Data</td>
            <td>Internet</td>
            <td>₦3,500</td>
          </tr>

          <tr>
            <td>11 Nov 2026</td>
            <td>Toothpaste</td>
            <td>Personal Care</td>
            <td>₦8,000</td>
          </tr>

            </tbody>
        </table>

      </div>
    </div>
  );
}
