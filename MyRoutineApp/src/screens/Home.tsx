import { View,Text, StyleSheet, Pressable, ScrollView } from "react-native"
import { useState } from "react";
import { Expense, ExpenseCategory, initialExpenses } from "../utils/types/GastosProps";
import CustomButton from "../components/CustomButton";



export default function Home(){
    type DeletedExpense = {
        expense: Expense;
        index: number;
    };

    const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

    const [budget, setBudget] = useState<number>(1500);

    const [activeCategory, setActiveCategory] = useState<ExpenseCategory | "todas">("todas");

    const [onlyPending, setOnlyPending] = useState<boolean>(false);

    const [isLoading, setIsLoading] = useState<boolean>(true);

    const [deletedExpense, setDeletedExpense] = useState<DeletedExpense | null>(null);

    const [description, setDescription] = useState<string>("");

    const [amount, setAmount] = useState<string>("");

    const [newCategory, setNewCategory] = useState<ExpenseCategory>("comida");

    const [nextId, setNextId] = useState<number>(9);
    const filtros: (ExpenseCategory | "todas")[] = [
        "todas",
        "comida",
        "transporte",
        "ocio",
        "estudio"
    ];

    const togglePaid = (id: number) => {
        setExpenses((prevExpenses) =>
            prevExpenses.map((expense) =>
                expense.id === id
                    ? { ...expense, paid: !expense.paid }
                    : expense
            )
        );
    };

    const filteredExpenses = expenses.filter((expense) => {
    const matchesCategory =
        activeCategory === "todas" ||
        expense.category === activeCategory;

    const matchesPending =
        !onlyPending || !expense.paid;

    return matchesCategory && matchesPending;
});

    return(
        <View>
            <Text>Welcome home, {email} </Text>
        </View>
    )
}