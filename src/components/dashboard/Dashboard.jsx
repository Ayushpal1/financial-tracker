import { useMemo, useState } from "react";
import LineChartView from "../chart/LineChartView";
// import LineEditor from "../editor/LineEditor";
import SalaryEditor from "./SalaryEditor";
import InvestmentEditor from "../editor/InvestmentEditor";
import TimelineControls from "./TimelineControls";
import ExpenseEditor from "../editor/ExpenseEditor";
import ExistingInfoEditor from "../editor/ExistingInfoEditor";

/*const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];*/

export default function Dashboard() {

  // variable Declarations
  const NOW = new Date();
  const START_YEAR = NOW.getFullYear();
  const START_MONTH = NOW.getMonth(); // 0-based


  const getMonthlyRate = (annualRate) => annualRate / 12 / 100; // this is calculating interest on interest. change it to implement both.

  // state declarations
  const [salary, setSalary] = useState({
    monthlySalary: 80000,
    yearlyIncrementRate: 1, // %
    startMonthIndex: 0,
    pf : 0
  });

  const [investmentConfig, setInvestmentConfig] = useState({
    annualReturnRate: 12, // %
  });

  const [timelineConfig, setTimelineConfig] = useState({
    totalYears: 20,       // simulation length TODO : Bug is present here. max limit is only 10 years in chart.
    viewStartMonth: 0,    // slider controlled
    viewLength: 12        // months visible
  });

  const totalMonths = timelineConfig.totalYears * 12; // 240 months 

  // transactions are divided into two parts expense and investment.
  const [transactions, setTransactions] = useState([
    // just a single transaction.
    {
      id: crypto.randomUUID(),
      name: "Netflix",
      category: "Entertainment",
      type: "expense",
      color: "#ff4d4f",
      monthly: Array(totalMonths).fill(499)
    },
    {
      id: crypto.randomUUID(),
      name: "Airtel",
      category: "Bills",
      type: "expense",
      color: "#ff4d4f",
      monthly: Array(totalMonths).fill(2000)
    }
  ]);

  const [initialSavings, setInitialSavings] = useState(400000);

  // separate the expenses and investments.
  const expenses = transactions.filter(t => t.type === "expense");
  const investments = transactions.filter(t => t.type === "investment");
  // const income = transactions.filter(t => t.type === "income");

  const simulationResult = useMemo(() => {
    // const totalMonths = timelineConfig.totalYears * 12;

    // initialize array of totalMonths for expense, savings, investment to be zero initially.
    const expenses = Array(totalMonths).fill(0);
    const savings = Array(totalMonths).fill(0);
    const investmentValue = Array(totalMonths).fill(0);
    const salaryArray = Array(totalMonths).fill(salary.monthlySalary); //salaray timeline
    const pfArray = Array(totalMonths).fill(salary.pf);
    for (let i = 12; i < salaryArray.length; i++) {
      if(i % 12 === 0){
        salaryArray[i] = Math.round(salaryArray[i - 1] * (1 + salary.yearlyIncrementRate / 100));
      }else{
        salaryArray[i] = salaryArray[i - 1];
      }
    }

    //deducts pf from salary
    for(let i = 0; i < salaryArray.length; i++){
      salaryArray[i] = salaryArray[i] - salary.pf;
    }

    //adds monthly pf to pf timeline
    for(let i=1; i<pfArray.length; i++){
      pfArray[i] = pfArray[i-1] + salary.pf; 
    }

    //expense timeline
    transactions
      .filter(t => t.type === "expense")
      .forEach(t => {
        t.monthly.forEach((v, i) => {
          for (let m = i; m < totalMonths; m += 12) {
            expenses[m] += v;  // expenses are cumulative here. maybe change it.
          }
        });
      });

    let cash = 0;
    let portfolio = 0;

    for (let m = 0; m < totalMonths; m++) {
      // Salary
      if (m >= salary.startMonthIndex) {
        cash = salary.monthlySalary;  // salary is cumulative with savings. change it.
      }

      if(m == 0){
        cash += initialSavings; // adding initial savings to the cash in hand for the first month.
      }

      // Expenses
      cash -= expenses[m];

      //Monthly investments
      transactions
        .filter(t => t.type === "investment" && t.investmentKind === "monthly")
        .forEach(inv => {
          if (m >= inv.startMonth) {
            cash -= inv.amount;  // decreasing from the cumulative cash. change it.

            portfolio += inv.amount;
            portfolio *= (1 + getMonthlyRate(inv.annualReturnRate));  // multiplication is there to add and get the interest amount 
          }
        });

      //One-time investments
      transactions
        .filter(t => t.type === "investment" && t.investmentKind === "onetime")
        .forEach(inv => {
          if (m === inv.startMonth) {
            cash -= inv.amount;
            portfolio += inv.amount;
          }
          if (m > inv.startMonth) {
            portfolio *= (1 + getMonthlyRate(inv.annualReturnRate));
          }
        });

      /*let newSalary = salary[0].monthlySalary;

      transactions
        .filter(t => t.type === "income")
        .forEach(sal => {
          if (sal.startMonthIndex % 12 === 0) {
            newSalary = newSalary
          }
        })*/

      savings[m] = Math.round((savings[m - 1] || 0) + cash); //savings is cumulative
      investmentValue[m] = Math.round(portfolio);
    }

    return { savings, investmentValue, expenses, salaryArray, pfArray };
  }, [transactions, salary, timelineConfig, initialSavings]);


  const chartLines = useMemo(() => {
    const { viewStartMonth, viewLength } = timelineConfig;
    const end = Math.min(viewStartMonth + viewLength, totalMonths);

    const labels = [];
    const yearMarkers = [];

    let lastYear = null;

    for (let i = viewStartMonth; i < end; i++) {
      const { month, year } = getMonthYearLabel(
        START_YEAR,
        START_MONTH,
        i
      );

      labels.push(month);

      // Show year, only when it changes
      yearMarkers.push(
        year !== lastYear ? year : ""
      );

      lastYear = year;
    }

    return [
      {
        name: "Savings",
        color: "#52c41a",
        monthly: simulationResult.savings.slice(viewStartMonth, end),
        labels,
        years: yearMarkers
      },
      {
        name: "Investment Value",
        color: "#597ef7",
        monthly: simulationResult.investmentValue.slice(viewStartMonth, end),
        labels,
        years: yearMarkers
      },
      {
        name: "Expenses",
        color: "#f75959ff",
        monthly: simulationResult.expenses.slice(viewStartMonth, end),
        labels,
        years: yearMarkers
      },
      {
        name: "Salary",
        color: "#ba59f7ff",
        monthly: simulationResult.salaryArray.slice(viewStartMonth, end),
        labels,
        years: yearMarkers
      },
      {
        name: "pf",
        color: "#f7d159ff",
        monthly: simulationResult.pfArray.slice(viewStartMonth, end),
        labels,
        years: yearMarkers
      }
    ];
  }, [simulationResult, timelineConfig]);


  function getMonthYearLabel(baseYear, baseMonth, offset) {
    const date = new Date(baseYear, baseMonth + offset, 1);
    return {
      month: date.toLocaleString("default", { month: "short" }),
      year: date.getFullYear()
    };
  }


  return (
    <div style={{ padding: 24 }}>
      <h2>Personal Finance Overview</h2>

      <ExistingInfoEditor initialSavings={initialSavings} onChange={setInitialSavings} />

      <SalaryEditor salary={salary} onChange={setSalary} />

      <TimelineControls
        config={timelineConfig}
        onChange={setTimelineConfig}
        maxMonths={totalMonths}
      />

      <LineChartView lines={chartLines} />

      <hr />

      <ExpenseEditor
        expenses={expenses}
        onChange={updated =>
          setTransactions([...updated, ...investments])
        }
      />

      <hr />

      <InvestmentEditor
        investments={investments}
        onChange={updated =>
          setTransactions([...expenses, ...updated])
        }
      />

    </div>
  );

}
