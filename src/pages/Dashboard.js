import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import Cards from "../Components/Cards";
import AddExpenseModal from "../Components/AddExpenseModal";
import AddIncomeModal from "../Components/AddIncomeModal";
import AddSavingsModal from "../Components/AddSavingsModal";
import TransactionModal from "../Components/TransactionModal";

const STORAGE_KEY = "transactions";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [savings, setSavings] = useState(0);

  const [showIncome, setShowIncome] = useState(false);
  const [showExpenses, setShowExpenses] = useState(false);
  const [showSavings, setShowSavings] = useState(false);
  const [showTransaction, setShowTransaction] = useState(false);


  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    setTransactions(data);
  }, []);

 
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

    let inc = 0;
    let exp = 0;
    let sav = 0;

    transactions.forEach((t) => {
      if (t.type === "income") inc += Number(t.amount);
      if (t.type === "expense") exp += Number(t.amount);
      if (t.type === "savings") sav += Number(t.amount);
    });

    setIncome(inc);
    setExpenses(exp);
    setSavings(sav);
  }, [transactions]);

  const balance = income - expenses;

  const onAddTransaction = (values, type) => {
    const transaction = {
      name: values.name,
      amount: Number(values.amount),
      tag: values.tag,
      type,
      date: values.date.format("YYYY-MM-DD"),
    };

    setTransactions((prev) => [...prev, transaction]);

    setShowIncome(false);
    setShowExpenses(false);
  };

  const onEditTransaction = (index, updatedTransaction) => {
    setTransactions((prev) => {
      const list = [...prev];
      list[index] = updatedTransaction;
      return list;
    });
  };

  const resetAll = () => {
    setTransactions([]);
    setIncome(0);
    setExpenses(0);
    setSavings(0);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <>
      <Header showArrow={true} showLogout={false} />

      <Cards
        balance={balance}
        income={income}
        expenses={expenses}
        savings={savings}
        transactionsCount={transactions.length}
        openIncome={() => setShowIncome(true)}
        openExpense={() => setShowExpenses(true)}
        openSavings={() => setShowSavings(true)}
        openTransactions={() => setShowTransaction(true)}
        reset={resetAll}
      />

      <AddIncomeModal
        open={showIncome}
        onCancel={() => setShowIncome(false)}
        onFinish={(v) => onAddTransaction(v, "income")}
      />

      <AddExpenseModal
        open={showExpenses}
        onCancel={() => setShowExpenses(false)}
        onFinish={(v) => onAddTransaction(v, "expense")}
      />

      <AddSavingsModal
        open={showSavings}
        onCancel={() => setShowSavings(false)}
        onSave={({ amount, tag }) => {
          const saving = {
            name: "Monthly Savings",
            amount: Number(amount),
            tag,
            type: "savings",
            date: new Date().toISOString().slice(0, 10),
          };

          setTransactions((prev) => [...prev, saving]);
          setShowSavings(false);
        }}
      />

      <TransactionModal
        open={showTransaction}
        onCancel={() => setShowTransaction(false)}
        transactions={transactions}
        onEdit={onEditTransaction}
      />
    </>
  );
}

export default Dashboard;

