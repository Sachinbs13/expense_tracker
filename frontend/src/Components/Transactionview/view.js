import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext'; // Assuming you have a global context for data fetching
import History from '../../History/History'; // Assuming this is where your History component is located
import { InnerLayout } from '../../styles/Layouts';

const HistorySection = () => {
    const { getIncomes, getExpenses, incomes, expenses } = useGlobalContext();

    useEffect(() => {
        getIncomes();
        getExpenses();
    }, []);

    return (
        <InnerLayout>
            <h1>All Transactions</h1>
            <HistoryStyled>
                <div className="first-transaction">
                    <h2 className="salary-title">Min <span>Income</span> Max</h2>
                    <div className="salary-item">
                        <p>
                            ${Math.min(...incomes.map(item => item.amount))}
                        </p>
                        <p>
                            ${Math.max(...incomes.map(item => item.amount))}
                        </p>
                    </div>
                    <h2 className="salary-title">Min <span>Expense</span> Max</h2>
                    <div className="salary-item">
                        <p>
                            ${Math.min(...expenses.map(item => item.amount))}
                        </p>
                        <p>
                            ${Math.max(...expenses.map(item => item.amount))}
                        </p>
                    </div>
                </div>
                <div className="history-con">
                    <History />
                </div>
            </HistoryStyled>
        </InnerLayout>
    );
};

const HistoryStyled = styled.div`
    .first-transaction {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 2rem;

        h2 {
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 1.2rem;
        }

        .salary-item {
            background: #fcf6f9;
            border: 2px solid #ffffff;
            box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
            padding: 0.5rem;
            border-radius: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;

            p {
                font-weight: 600;
                font-size: 1.2rem;
            }
        }
    }

    .history-con {
        margin-top: 2rem;
        display: grid;
        grid-gap: 1.5rem;

        h2 {
            margin: 1rem 0;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
    }
`;

export default HistorySection;
