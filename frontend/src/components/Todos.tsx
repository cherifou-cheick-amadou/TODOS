import React, { useEffect, useState, createContext, useContext } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Input,
  Stack,
  Text,
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogBody,
  DialogFooter,
  DialogActionTrigger,
} from "@chakra-ui/react";

// --------------------------
// 🔹 Interface Todo
// --------------------------
interface Todo {
  id: number;
  item: string;
}

interface UpdateTodoProps {
  item: string;
  id: number;
  fetchTodos: () => void;
}

interface DeleteTodoProps {
  id: number;
  fetchTodos: () => void;
}

interface TodoHelperProps {
  item: string;
  id: number;
  fetchTodos: () => void;
}

// --------------------------
// 🔹 Contexte Todos
// --------------------------
const TodosContext = createContext<{
  todos: Todo[];
  fetchTodos: () => void;
}>({
  todos: [],
  fetchTodos: () => {},
});

// --------------------------
// 🔹 Composant UpdateTodo
// --------------------------
const UpdateTodo = ({ item, id, fetchTodos }: UpdateTodoProps) => {
  const [todo, setTodo] = useState(item);

  const updateTodo = async () => {
    await fetch(`http://localhost:8000/todo/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ item: todo }),
    });

    fetchTodos();
  };

  return (
    <DialogRoot>
      <DialogTrigger asChild>
        <Button size="sm">Update</Button>
      </DialogTrigger>

      <DialogContent
        position="fixed"
        top="50%"
        left="50%"
        transform="translate(-50%, -50%)"
        bg="white"
        p={6}
        rounded="md"
        shadow="xl"
        maxW="md"
        w="90%"
        zIndex={1000}
      >
        <DialogHeader>
          <DialogTitle>Update Todo</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <Input
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
        </DialogBody>

        <DialogFooter>
          <DialogActionTrigger asChild>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
          </DialogActionTrigger>

          <Button size="sm" onClick={updateTodo}>
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  );
};

// --------------------------
// 🔹 Composant DeleteTodo
// --------------------------
const DeleteTodo = ({ id, fetchTodos }: DeleteTodoProps) => {
  const deleteTodo = async () => {
    await fetch(`http://localhost:8000/todo/${id}`, {
      method: "DELETE",
    });

    fetchTodos();
  };

  return (
    <Button h="1.5rem" size="sm" colorScheme="red" onClick={deleteTodo}>
      Delete
    </Button>
  );
};

// --------------------------
// 🔹 Composant TodoHelper
// --------------------------
function TodoHelper({ item, id, fetchTodos }: TodoHelperProps) {
  return (
    <Box p={3} shadow="sm" borderRadius="md" borderWidth="1px">
      <Flex justify="space-between" align="center">
        <Text fontWeight="bold">{item}</Text>

        <Flex gap={2}>
          <UpdateTodo item={item} id={id} fetchTodos={fetchTodos} />
          <DeleteTodo id={id} fetchTodos={fetchTodos} />
        </Flex>
      </Flex>
    </Box>
  );
}

// --------------------------
// 🔹 Composant AddTodo
// --------------------------
function AddTodo() {
  const [item, setItem] = useState("");
  const { todos, fetchTodos } = useContext(TodosContext);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newTodo = {
      id: todos.length + 1,
      item: item,
    };

    await fetch("http://localhost:8000/todo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    });

    setItem("");
    fetchTodos();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        type="text"
        placeholder="Add a todo item"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />
    </form>
  );
}

// --------------------------
// 🔹 Composant principal Todos
// --------------------------
export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const response = await fetch("http://localhost:8000/todo");
    const data = await response.json();
    setTodos(data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <TodosContext.Provider value={{ todos, fetchTodos }}>
      <Container maxW="container.xl" pt="100px">
        <AddTodo />

        <Stack gap={5} mt={5}>
          {todos.map((todo) => (
            <TodoHelper
              key={todo.id}
              item={todo.item}
              id={todo.id}
              fetchTodos={fetchTodos}
            />
          ))}
        </Stack>
      </Container>
    </TodosContext.Provider>
  );
}
