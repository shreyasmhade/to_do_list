import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTrash, FaEdit, FaSave, FaTimes, FaPlus, FaCheck, FaReact, FaGithub, FaEnvelope } from "react-icons/fa";
import { SiTailwindcss, SiFramer } from "react-icons/si";
import { Sun, Moon, ClipboardList, AlertCircle, Linkedin } from "lucide-react";

function App() {
  const [count, setCounter] = useState(0);
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Load todos + dark mode from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");
    const savedDarkMode = localStorage.getItem("darkMode");

    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos);
      setTodos(parsedTodos);
      setCounter(parsedTodos.filter(todo => !todo.completed).length);
    }

    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save todos + dark mode to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [todos, darkMode]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!todo.trim()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));

    const newTodo = {
      id: Date.now(),
      todo: todo.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTodos([newTodo, ...todos]);
    setTodo("");
    setCounter(count + 1);
    setIsLoading(false);
  };

  const handleCheck = async (index) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 200));

    const updatedTodos = [...todos];
    updatedTodos[index].completed = !updatedTodos[index].completed;

    let newTodos;
    if (updatedTodos[index].completed) {
      const [completedTask] = updatedTodos.splice(index, 1);
      newTodos = [...updatedTodos, completedTask];
      setCounter(count - 1);
    } else {
      const [undoTask] = updatedTodos.splice(index, 1);
      newTodos = [undoTask, ...updatedTodos];
      setCounter(count + 1);
    }

    setTodos(newTodos);
    setIsLoading(false);
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditText(todos[index].todo);
  };

  const handleSaveEdit = async (index) => {
    if (!editText.trim()) return;

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 200));

    const updatedTodos = [...todos];
    updatedTodos[index].todo = editText.trim();
    setTodos(updatedTodos);
    setEditingIndex(null);
    setEditText("");
    setIsLoading(false);
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditText("");
  };

  const handleDelete = async (index) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 200));

    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);

    if (!todos[index].completed) {
      setCounter(count - 1);
    }
    setIsLoading(false);
  };

  const clearCompleted = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 300));

    const activeTodos = todos.filter(todo => !todo.completed);
    setTodos(activeTodos);
    setIsLoading(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    },
    exit: { y: -20, opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 flex flex-col justify-center items-center ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className={`w-12 h-12 border-4 border-transparent border-t-${darkMode ? 'white' : 'purple-600'} rounded-full`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className={`w-full rounded-3xl shadow-2xl p-8 ${
            darkMode 
              ? 'bg-gray-800/80 backdrop-blur-lg border border-gray-700' 
              : 'bg-white/80 backdrop-blur-lg border border-white/20'
          }`}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-2xl ${
                darkMode ? 'bg-purple-600/20' : 'bg-purple-100'
              }`}>
                <ClipboardList className={darkMode ? 'text-purple-400' : 'text-purple-600'} size={32} />
              </div>
              <div>
                <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  To-Do List
                </h1>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {count} task{count !== 1 ? 's' : ''} remaining
                </p>
              </div>
            </div>

            <div className="flex space-x-3">
              {todos.some(todo => todo.completed) && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={clearCompleted}
                  className={`px-4 py-2 rounded-xl font-semibold text-sm ${
                    darkMode 
                      ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30' 
                      : 'bg-red-100 text-red-600 hover:bg-red-200'
                  }`}
                >
                  Clear Completed
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-2xl ${
                  darkMode 
                    ? 'bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
            </div>
          </div>

          {/* Add Todo Form */}
          <motion.form
            onSubmit={handleAdd}
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className={`flex rounded-2xl overflow-hidden border-2 ${
              darkMode ? 'border-gray-600' : 'border-gray-200'
            } focus-within:border-purple-500 transition-colors duration-200`}>
              <input
                type="text"
                placeholder="Add your task..."
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                className={`flex-1 px-6 py-4 text-lg outline-none ${
                  darkMode 
                    ? 'bg-gray-700/50 text-white placeholder-gray-400' 
                    : 'bg-white text-gray-900 placeholder-gray-500'
                }`}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!todo.trim()}
                className={`px-8 font-semibold flex items-center space-x-2 ${
                  darkMode 
                    ? 'bg-purple-600 text-white hover:bg-purple-700 disabled:bg-purple-600/50' 
                    : 'bg-purple-500 text-white hover:bg-purple-600 disabled:bg-purple-400'
                } transition-colors duration-200`}
              >
                <FaPlus className="text-sm" />
                <span>Add</span>
              </motion.button>
            </div>
          </motion.form>

          {/* Todo List */}
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {todos.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`text-center py-12 rounded-2xl ${
                    darkMode ? 'bg-gray-700/30' : 'bg-gray-50'
                  }`}
                >
                  <AlertCircle className={`mx-auto mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} size={48} />
                  <h3 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    No tasks yet
                  </h3>
                  <p className={darkMode ? 'text-gray-500' : 'text-gray-400'}>
                    Add a task above to get started!
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="space-y-3"
                >
                  {todos.map((item, index) => (
                    <motion.div
                      key={item.id}
                      variants={itemVariants}
                      layout
                      exit="exit"
                      className={`group rounded-2xl p-4 transition-all duration-200 ${
                        darkMode ? 'bg-gray-700/50 hover:bg-gray-700/70' : 'bg-white hover:bg-gray-50'
                      } shadow-lg hover:shadow-xl border ${
                        darkMode ? 'border-gray-600' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleCheck(index)}
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                              item.completed
                                ? 'bg-green-500 border-green-500'
                                : darkMode
                                ? 'border-gray-500 hover:border-green-500'
                                : 'border-gray-400 hover:border-green-500'
                            }`}
                          >
                            {item.completed && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 300 }}
                              >
                                <FaCheck className="text-white text-xs" />
                              </motion.div>
                            )}
                          </motion.button>

                          {editingIndex === index ? (
                            <div className="flex items-center space-x-3 flex-1">
                              <input
                                type="text"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                className={`flex-1 px-3 py-2 rounded-xl outline-none ${
                                  darkMode ? 'bg-gray-600 text-white' : 'bg-gray-100 text-gray-900'
                                }`}
                                autoFocus
                                onKeyPress={(e) => {
                                  if (e.key === 'Enter') handleSaveEdit(index);
                                  if (e.key === 'Escape') handleCancelEdit();
                                }}
                              />
                              <div className="flex space-x-2">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleSaveEdit(index)}
                                  className={`p-2 rounded-xl ${
                                    darkMode 
                                      ? 'bg-green-600/20 text-green-400 hover:bg-green-600/30' 
                                      : 'bg-green-100 text-green-600 hover:bg-green-200'
                                  }`}
                                >
                                  <FaSave size={16} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={handleCancelEdit}
                                  className={`p-2 rounded-xl ${
                                    darkMode 
                                      ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30' 
                                      : 'bg-red-100 text-red-600 hover:bg-red-200'
                                  }`}
                                >
                                  <FaTimes size={16} />
                                </motion.button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <span className={`flex-1 text-lg ${
                                item.completed
                                  ? `line-through ${darkMode ? 'text-gray-500' : 'text-gray-400'}`
                                  : darkMode ? 'text-white' : 'text-gray-900'
                              }`}>
                                {item.todo}
                              </span>
                              <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleEdit(index)}
                                  disabled={item.completed}
                                  className={`p-2 rounded-xl ${
                                    item.completed
                                      ? 'cursor-not-allowed opacity-50'
                                      : darkMode
                                      ? 'bg-blue-600/20 text-blue-400 hover:bg-blue-600/30'
                                      : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                                  }`}
                                >
                                  <FaEdit size={16} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleDelete(index)}
                                  className={`p-2 rounded-xl ${
                                    darkMode 
                                      ? 'bg-red-600/20 text-red-400 hover:bg-red-600/30' 
                                      : 'bg-red-100 text-red-600 hover:bg-red-200'
                                  }`}
                                >
                                  <FaTrash size={16} />
                                </motion.button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

                  {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
        className={`mt-12 mb-6 w-full text-center border-t pt-6 transition-colors duration-300 ${
          darkMode
            ? 'border-gray-700 text-gray-300'
            : 'border-gray-200 text-gray-700'
        }`}
      >
        {/* Signature */}
        <p className="text-base md:text-lg font-medium tracking-wide flex items-center justify-center gap-2 mb-4">
          Designed with
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
            className="text-red-500"
          >
            ❤️
          </motion.span>
          by
          <span
            className={`font-semibold ${
              darkMode ? 'text-purple-400' : 'text-purple-600'
            }`}
          >
            Shreyas Mhade
          </span>
        </p>

        {/* Tech Stack Section */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-5">
          <div className="flex items-center gap-2">
            <FaReact className="text-sky-400 w-5 h-5" />
            <span>React</span>
          </div>
          <div className="flex items-center gap-2">
            <SiTailwindcss className="text-cyan-400 w-5 h-5" />
            <span>TailwindCSS</span>
          </div>
          <div className="flex items-center gap-2">
            <SiFramer className="text-pink-500 w-5 h-5" />
            <span>Framer Motion</span>
          </div>
          <div className="flex items-center gap-2">
            <FaGithub className="text-gray-500 w-5 h-5" />
            <span>LocalStorage</span>
          </div>
        </div>

        {/* Contact / Social Links */}
        <div className="flex justify-center items-center gap-8">
          {/* LinkedIn */}
          <motion.a
            whileHover={{ scale: 1.15 }}
            href="https://www.linkedin.com/in/shreyas-mhade/"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              darkMode
                ? 'text-blue-400 hover:text-blue-300'
                : 'text-blue-600 hover:text-blue-700'
            }`}
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </motion.a>

          {/* GitHub */}
          <motion.a
            whileHover={{ scale: 1.15 }}
            href="https://github.com/shreyasmhade"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              darkMode
                ? 'text-gray-300 hover:text-white'
                : 'text-gray-800 hover:text-black'
            }`}
            aria-label="GitHub"
          >
            <FaGithub size={22} />
          </motion.a>

          {/* Email */}
          <motion.a
            whileHover={{ scale: 1.15 }}
            href="mailto:mhadeshreyas911@gmail.com"
            className={`transition-colors ${
              darkMode
                ? 'text-red-400 hover:text-red-300'
                : 'text-red-600 hover:text-red-700'
            }`}
            aria-label="Email"
          >
            <FaEnvelope size={22} />
          </motion.a>
        </div>

        {/* Small note */}
        <p className="text-sm mt-4 opacity-70">
          © {new Date().getFullYear()} Shreyas Mhade. All rights reserved.
        </p>
      </motion.footer>

    </div>
  );
}

export default App;
