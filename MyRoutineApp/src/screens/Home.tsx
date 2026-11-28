import { View,Text, StyleSheet, Pressable, ScrollView, Switch } from "react-native"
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

    const deleteExpense = (id: number) => {
    setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense.id !== id)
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

    const emptyMessage =
    activeCategory === "todas"
        ? onlyPending
            ? "No hay gastos pendientes"
            : "No hay gastos"
        : onlyPending
            ? `No hay gastos de ${activeCategory} pendientes`
            : `No hay gastos de ${activeCategory}`;

    return(
        <ScrollView style={styles.container}>
            <Text style={styles.text}>Presupuesto semanal: L. {budget.toFixed(2)}</Text>

            <CustomButton
                title="-100"
                variant="secondary"
                disabled={budget <= 500}
                onPressButton={() => {
                    setBudget(prev => Math.max(500, prev - 100));
                }}
            />

            <CustomButton
                title="+100"
                variant="primary"
                disabled={budget >= 5000}
                onPressButton={() => {
                    setBudget(prev => Math.min(5000, prev + 100));
                }}
            />
            <View style={styles.filtersContainer}>
                {filtros.map((category) => (
                    <Pressable
                        key={category}
                        onPress={() => setActiveCategory(category)}
                        style={[
                            styles.filterButton,
                            activeCategory === category && styles.activeFilter
                        ]}
                    >
                        <Text style={[ styles.filterText,
                                activeCategory === category && styles.activeFilterText]}>
                            {category === "todas"
                                ? "Todas"
                                : category.charAt(0).toUpperCase() + category.slice(1)}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <View style={styles.pendingContainer}>
                <Text style={styles.filterText}>Solo pendientes</Text>
                <Switch
                    value={onlyPending}
                    onValueChange={setOnlyPending}
                />
            </View>

            <View>
                {filteredExpenses.length === 0 ? (
                    <Text style={styles.emptyMessage}>
                        {emptyMessage}
                    </Text>) : 
                    (filteredExpenses.map((expense, index) => (
                        <View key={expense.id} style={styles.expenseCard}>
                            <Text>{index + 1}.</Text>

                            <Text>{expense.description}</Text>

                            <Text>{expense.category}</Text>

                            <Text>L. {expense.amount.toFixed(2)}</Text>

                            <Text>{expense.paid ? "Pagado" : "Pendiente"}</Text>

                            <CustomButton
                                title={
                                    expense.paid
                                        ? "Marcar como pendiente"
                                        : "Marcar como pagado"
                                }
                                variant="secondary"
                                onPressButton={() => togglePaid(expense.id)}
                            />

                            <CustomButton
                                title="Eliminar"
                                variant="tertiary"
                                onPressButton={() => deleteExpense(expense.id)}
                            />
                        </View>
                    ))
                )}
            </View>
        </ScrollView>

        
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 50,
        padding:20
    },
    text:{
        fontSize: 20
    },
    filtersContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        marginVertical: 15,
        gap: 8
    },

    filterButton: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
        backgroundColor: "lightgray"
    },

    activeFilter: {
        backgroundColor: "#24327b"
    },

    filterText: {
        color: "black",
        fontSize: 13
    },

    activeFilterText: {
        color: "white"
    },

    expenseCard: {
        padding: 12,
        marginVertical: 5,
        marginHorizontal: 15,
        borderWidth: 1,
        borderColor: "lightgray",
        borderRadius: 8
    }, 

    pendingContainer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        marginVertical: 10
    },

    emptyMessage: {
        textAlign: "center",
        fontSize: 16,
        marginTop: 20,
        color: "gray"
    },
});