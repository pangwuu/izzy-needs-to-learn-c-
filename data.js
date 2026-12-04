// All curriculum content lives here so the plan, quizzes and cheat sheet can be
// edited without touching app logic. Text in `backticks` renders as inline code. Lesson URLs are from learncpp.com's table of contents.
const L = "https://www.learncpp.com/cpp-tutorial/";

window.CPP_DATA = {
  days: [
    {
      n: 1,
      title: "How C++ builds",
      tagline: "Compiler, linker, headers and undefined behaviour",
      why: "Python and Java hide the build. In C++ each .cpp file compiles on its own and the linker stitches them together, so most early errors are about declarations, headers and linking rather than logic.",
      lessons: [
        ["0.5", "Introduction to the compiler, linker, and libraries", "introduction-to-the-compiler-linker-and-libraries/"],
        ["0.11", "Configuring your compiler: Warning and error levels", "configuring-your-compiler-warning-and-error-levels/"],
        ["1.6", "Uninitialized variables and undefined behavior", "uninitialized-variables-and-undefined-behavior/"],
        ["2.7", "Forward declarations and definitions", "forward-declarations/"],
        ["2.8", "Programs with multiple code files", "programs-with-multiple-code-files/"],
        ["2.11", "Header files", "header-files/"],
        ["2.12", "Header guards", "header-guards/"],
        ["4.6", "Fixed-width integers and size_t", "fixed-width-integers-and-size-t/"]
      ],
      skim: "Skip chapter 1's basics (variables, if, loops). You already know them; the syntax is Java's.",
      exercise: {
        goal: "Split a program across files, then break the build on purpose.",
        steps: [
          "Create `price.h` that declares `double mid(double bid, double ask);` inside a header guard.",
          "Define `mid` in `price.cpp`.",
          "In `main.cpp`, include `price.h` and print `mid(100.0, 100.5)`.",
          "Build with `g++ main.cpp price.cpp -o app`, then again with CMake (see the Setup tab).",
          "Remove `price.cpp` from the build and read the error."
        ],
        check: "The compile step succeeds and the link step fails with `undefined reference to mid`. You will see this error more than any other in week one."
      }
    },
    {
      n: 2,
      title: "Values, references, const",
      tagline: "Copy by default, and how to avoid it",
      why: "Java variables of class type are references; C++ variables are the objects themselves. Assigning or passing by value copies the whole thing. References and const are how you share without copying.",
      lessons: [
        ["5.6", "Constexpr variables", "constexpr-variables/"],
        ["5.7", "Introduction to std::string", "introduction-to-stdstring/"],
        ["5.8", "Introduction to std::string_view", "introduction-to-stdstring_view/"],
        ["10.4", "Narrowing conversions, list initialization, and constexpr initializers", "narrowing-conversions-list-initialization-and-constexpr-initializers/"],
        ["10.8", "Type deduction for objects using the auto keyword", "type-deduction-for-objects-using-the-auto-keyword/"],
        ["12.3", "Lvalue references", "lvalue-references/"],
        ["12.5", "Pass by lvalue reference", "pass-by-lvalue-reference/"],
        ["12.6", "Pass by const lvalue reference", "pass-by-const-lvalue-reference/"]
      ],
      skim: "Chapter 4 on fundamental types: read only 4.5 (unsigned) if you have spare minutes.",
      exercise: {
        goal: "See exactly when C++ copies, and how references avoid it.",
        steps: [
          "Write `void printBook(const std::vector<double>& levels)`.",
          "Write a second version that takes the vector by value.",
          "Make a struct whose copy constructor prints `copied`, and pass it to a by-value and a by-`const&` function.",
          "Change one function to take `std::string_view` and call it with a string literal."
        ],
        check: "The by-value call prints on every call. The `const&` call never does."
      }
    },
    {
      n: 3,
      title: "Pointers and memory",
      tagline: "Stack, heap, and who owns what",
      why: "There is no garbage collector. Every object lives on the stack (dies at end of scope) or the heap (lives until someone frees it). Most crashes come from using memory after its owner freed it.",
      lessons: [
        ["12.7", "Introduction to pointers", "introduction-to-pointers/"],
        ["12.8", "Null pointers", "null-pointers/"],
        ["12.9", "Pointers and const", "pointers-and-const/"],
        ["12.12", "Return by reference and return by address", "return-by-reference-and-return-by-address/"],
        ["12.15", "std::optional", "stdoptional/"],
        ["20.2", "The stack and the heap", "the-stack-and-the-heap/"],
        ["19.1", "Dynamic memory allocation with new and delete", "dynamic-memory-allocation-with-new-and-delete/"]
      ],
      skim: "Skip pass-by-address part 2 and pointers-to-pointers for now.",
      exercise: {
        goal: "Let the sanitizer catch a dangling reference, then fix it the modern way.",
        steps: [
          "Write a function that returns a reference to one of its local variables.",
          "Compile with `-fsanitize=address`, run it, and read the report.",
          "Fix it by returning by value.",
          "Write `findOrder(id)` that returns `std::optional<Order>` instead of a null pointer."
        ],
        check: "The compiler probably warned you before ASan did. Treat that warning as an error."
      }
    },
    {
      n: 4,
      title: "Classes and RAII",
      tagline: "Constructors, destructors, and cleanup you never forget",
      why: "RAII (resource acquisition is initialisation) is the idea C++ is built on: a constructor grabs a resource and the destructor releases it when the object goes out of scope. It replaces try/finally and Python's with.",
      lessons: [
        ["14.4", "Const class objects and const member functions", "const-class-objects-and-const-member-functions/"],
        ["14.9", "Introduction to constructors", "introduction-to-constructors/"],
        ["14.10", "Constructor member initializer lists", "constructor-member-initializer-lists/"],
        ["14.16", "Converting constructors and the explicit keyword", "converting-constructors-and-the-explicit-keyword/"],
        ["15.2", "Classes and header files", "classes-and-header-files/"],
        ["15.4", "Introduction to destructors", "introduction-to-destructors/"],
        ["21.13", "Shallow vs. deep copying", "shallow-vs-deep-copying/"]
      ],
      skim: "Access specifiers and getters work like Java; skim 14.5 and 14.6 in two minutes.",
      exercise: {
        goal: "Build an RAII timer you will reuse for the rest of the week.",
        steps: [
          "Write a `ScopedTimer` class whose constructor stores `std::chrono::steady_clock::now()`.",
          "In the destructor, print the elapsed microseconds.",
          "Put one at the top of a function that has an early `return`."
        ],
        check: "It prints on every exit path, including the early return. That guarantee is RAII."
      }
    },
    {
      n: 5,
      title: "Move semantics and smart pointers",
      tagline: "Transfer ownership instead of copying",
      why: "Moving steals an object's internals (for example a vector's heap buffer) instead of copying them. Smart pointers put heap memory under RAII, so modern C++ code rarely calls new or delete directly.",
      lessons: [
        ["16.5", "Returning std::vector, and an introduction to move semantics", "returning-stdvector-and-an-introduction-to-move-semantics/"],
        ["22.1", "Introduction to smart pointers and move semantics", "introduction-to-smart-pointers-move-semantics/"],
        ["22.2", "R-value references", "rvalue-references/"],
        ["22.3", "Move constructors and move assignment", "move-constructors-and-move-assignment/"],
        ["22.4", "std::move", "stdmove/"],
        ["22.5", "std::unique_ptr", "stdunique_ptr/"],
        ["22.6", "std::shared_ptr", "stdshared_ptr/"]
      ],
      skim: "22.7 (weak_ptr) can wait unless your codebase uses shared_ptr heavily.",
      exercise: {
        goal: "Feel the difference between copying and transferring ownership.",
        steps: [
          "Store `std::unique_ptr<Strategy>` objects in a `std::vector`.",
          "Try to copy the vector and read the compiler error.",
          "Transfer it with `std::move` instead.",
          "Write a rule-of-zero class: no custom copy, move or destructor."
        ],
        check: "The rule-of-zero class needs none because its members (`std::string`, `std::vector`, `std::unique_ptr`) already manage themselves."
      }
    },
    {
      n: 6,
      title: "STL, lambdas, templates",
      tagline: "The tools you will use every day",
      why: "Trading code lives in std::vector, hash maps, algorithms and lambdas. Templates are C++'s generics, but they are stamped out per type at compile time, which is why they are fast and why their errors are long.",
      lessons: [
        ["16.10", "std::vector resizing and capacity", "stdvector-resizing-and-capacity/"],
        ["18.2", "Introduction to iterators", "introduction-to-iterators/"],
        ["18.3", "Introduction to standard library algorithms", "introduction-to-standard-library-algorithms/"],
        ["20.6", "Introduction to lambdas (anonymous functions)", "introduction-to-lambdas-anonymous-functions/"],
        ["20.7", "Lambda captures", "lambda-captures/"],
        ["11.6", "Function templates", "function-templates/"],
        ["13.13", "Class templates", "class-templates/"]
      ],
      skim: "learncpp has no up-to-date chapter on std::map or std::unordered_map; use cppreference for those (linked below).",
      exercise: {
        goal: "Measure `reserve()`, then use the containers and algorithms you'll see in trading code.",
        steps: [
          "Fill a `std::vector<double>` with 1,000,000 random prices, without calling `reserve()`.",
          "Repeat with `reserve(1'000'000)` first, and time both runs with your `ScopedTimer`.",
          "Sort orders by price, highest first, with `std::sort` and a lambda.",
          "Look orders up by id with `std::unordered_map<int, Order>`."
        ],
        check: "Compare timings only in a `-O2` build. Debug builds distort them."
      }
    },
    {
      n: 7,
      title: "Polymorphism and speed",
      tagline: "Virtual functions, noexcept, and cache-friendly code",
      why: "Virtual calls go through a table of function pointers, which blocks inlining. Low-latency shops often avoid them in hot paths, preallocate memory, and keep data contiguous so the CPU cache stays warm.",
      lessons: [
        ["25.2", "Virtual functions and polymorphism", "virtual-functions/"],
        ["25.4", "Virtual destructors, virtual assignment, and overriding virtualization", "virtual-destructors-virtual-assignment-and-overriding-virtualization/"],
        ["25.6", "The virtual table", "the-virtual-table/"],
        ["25.9", "Object slicing", "object-slicing/"],
        ["27.9", "Exception specifications and noexcept", "exception-specifications-and-noexcept/"],
        ["18.4", "Timing your code", "timing-your-code/"]
      ],
      skim: "Multiple and virtual inheritance (24.9, 25.8) are rare in trading code; skip them.",
      exercise: {
        goal: "See cache locality and `noexcept` show up in real numbers.",
        steps: [
          "Sum one million `Order` prices stored in a `std::vector<Order>`, then in a `std::list<Order>`.",
          "Build with `-O2` and time both.",
          "Remove `noexcept` from `Order`'s move constructor.",
          "Count how many copies the vector makes as it grows."
        ],
        check: "The vector/list gap comes from cache locality. The extra copies come from `std::move_if_noexcept`."
      }
    }
  ],

  extra: [
    ["cppreference: std::unordered_map", "https://en.cppreference.com/w/cpp/container/unordered_map"],
    ["cppreference: std::atomic", "https://en.cppreference.com/w/cpp/atomic/atomic"],
    ["C++ Core Guidelines", "https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines"],
    ["Compiler Explorer (see the assembly)", "https://godbolt.org/"],
    ["learncpp: Introduction to C++20", L + "introduction-to-c20/"]
  ],

  quiz: {
    1: [
      { q: "main.cpp calls add(), which is declared in math.h and defined in math.cpp. You run g++ main.cpp without math.cpp. Which stage fails?",
        o: ["The preprocessor", "The compiler", "The linker", "It runs, add() returns 0"], a: 2,
        e: "The declaration in math.h is enough for the compiler. The linker then looks for add()'s definition, can't find it, and reports an undefined reference." },
      { q: "What does a header guard (or #pragma once) prevent?",
        o: ["A header being included twice in the same .cpp file", "A function being called recursively", "Two .cpp files using the same header", "Slow compile times across the project"], a: 0,
        e: "#include is a text paste. Without a guard, a header pulled in twice through different includes would paste its definitions twice and break the one definition rule." },
      { q: "What does this print?", code: "int x;\nstd::cout << x;",
        o: ["0", "Garbage, and the program is still well-defined", "Undefined behaviour: anything can happen", "Compile error"], a: 2,
        e: "Reading an uninitialised local int is undefined behaviour. Unlike Java, C++ does not zero locals. Always initialise: int x{};" },
      { q: "Why use std::int64_t instead of long for a quantity field?",
        o: ["It is faster", "long can be 32 bits on some platforms (e.g. Windows)", "long is deprecated", "std::int64_t can hold decimals"], a: 1,
        e: "The standard only guarantees minimum sizes. long is 64 bits on Linux but 32 on Windows. Fixed-width types say exactly what you mean." },
      { q: "What does compiling with -fsanitize=address give you?",
        o: ["Faster code", "Runtime detection of out-of-bounds and use-after-free bugs", "Removal of all warnings", "Automatic garbage collection"], a: 1,
        e: "AddressSanitizer instruments memory accesses and crashes with a precise report at the first bad access. Use it on every debug build this week." }
    ],
    2: [
      { q: "In Java, Order a = b; makes a and b refer to the same object. In C++, Order a = b; does what?",
        o: ["Same as Java", "Copies b into a new object a", "Moves b into a", "Compile error"], a: 1,
        e: "C++ has value semantics. a is a new, independent copy. To alias, write Order& a = b;" },
      { q: "Best parameter type for a function that only reads a large std::vector<double>?",
        o: ["std::vector<double>", "std::vector<double>&", "const std::vector<double>&", "std::vector<double>*"], a: 2,
        e: "const& avoids the copy and promises not to modify. A non-const reference would also skip the copy, but callers couldn't pass temporaries or const objects." },
      { q: "After this, what is x?", code: "int x = 1, y = 2;\nint& r = x;\nr = y;\nr = 5;",
        o: ["x is 1, y is 5", "x is 5, y is 2", "x is 2, y is 5", "Compile error: can't reseat r"], a: 1,
        e: "A reference is bound once and can never be reseated. r = y copies y's value into x; r = 5 then sets x to 5. y is untouched." },
      { q: "What is wrong here?", code: "std::string_view sv = std::string{\"BTCUSD\"};\nstd::cout << sv;",
        o: ["Nothing", "string_view can't hold strings", "sv dangles: the temporary string is destroyed at the end of the first line", "It prints only the first character"], a: 2,
        e: "string_view doesn't own its characters. The temporary std::string dies at the semicolon, leaving sv pointing at freed memory." },
      { q: "What does int qty { 3.7 }; do?",
        o: ["qty is 3", "qty is 4", "Compile error: narrowing conversion", "Runtime exception"], a: 2,
        e: "Brace (list) initialisation forbids narrowing. int qty = 3.7; would compile and silently truncate to 3, which is why braces are preferred." }
    ],
    3: [
      { q: "What is the difference?", code: "const int* p1;\nint* const p2 = &x;",
        o: ["None", "p1 can't change what it points at's value; p2 can't be pointed elsewhere", "p1 can't be pointed elsewhere; p2 can't change the value", "Both are illegal"], a: 1,
        e: "Read right to left: p1 is a pointer to const int; p2 is a const pointer to int." },
      { q: "A function returns int& to one of its own local variables. The caller uses it. Result?",
        o: ["Works, the value is copied out", "Dangling reference: undefined behaviour", "Compile error", "The local is moved to the heap"], a: 1,
        e: "The local dies when the function returns. Compilers warn about this; AddressSanitizer catches it at runtime." },
      { q: "In std::vector<int> v(1000); inside a function, where do the 1000 ints live?",
        o: ["All on the stack", "All on the heap; the small vector object itself is on the stack", "In static memory", "In a CPU register"], a: 1,
        e: "The vector object (pointer, size, capacity) is on the stack. Its elements live in a heap buffer it owns and frees in its destructor." },
      { q: "You call new Order() and never call delete. What happens?",
        o: ["The garbage collector frees it", "It is freed at the end of the scope", "Memory leak until the process exits", "Compile error"], a: 2,
        e: "There is no garbage collector. This is why modern C++ uses std::unique_ptr or plain values instead of raw new." },
      { q: "Best return type for 'look up an order that may not exist'?",
        o: ["Order* (nullptr if missing)", "std::optional<Order>", "Order with id -1", "Throw an exception"], a: 1,
        e: "std::optional makes 'maybe absent' explicit in the type, like Optional in Java. A raw pointer would also raise questions about ownership." }
    ],
    4: [
      { q: "When does a local object's destructor run?",
        o: ["When the garbage collector decides", "At the end of its scope, including on early return or exception", "Only if you call delete", "At program exit"], a: 1,
        e: "Destruction is deterministic. This is what makes RAII reliable: locks unlock and files close the moment the scope ends." },
      { q: "Why must a const or reference member be set in the member initializer list?",
        o: ["Style only", "They must be initialised, and the constructor body can only assign", "It's faster to compile", "They can't be set at all"], a: 1,
        e: "By the time the body runs, all members already exist. Const and reference members can't be assigned afterwards, only initialised." },
      { q: "A class owns a raw new[] buffer and uses the default copy constructor. You copy an object, then both go out of scope. Result?",
        o: ["Two independent buffers", "Double delete: undefined behaviour", "Compile error", "Memory leak only"], a: 1,
        e: "The default copy is shallow: both objects hold the same pointer and both destructors free it. Fix with the rule of three or, better, use std::vector." },
      { q: "What is the only difference between struct and class in C++?",
        o: ["structs can't have methods", "structs are stack-only", "Default access: struct is public, class is private", "classes support inheritance, structs don't"], a: 2,
        e: "That's it. Convention: struct for plain data, class when there are invariants to protect." },
      { q: "What does explicit on a one-argument constructor prevent?",
        o: ["Inheritance", "Implicit conversions, e.g. passing 42 where a Price is expected", "Copying", "Calling it from other files"], a: 1,
        e: "Without explicit, Price(int) lets the compiler silently turn any int into a Price. Mark single-argument constructors explicit by default." }
    ],
    5: [
      { q: "What does std::move(x) actually do?",
        o: ["Moves x's memory to a new address", "Casts x to an rvalue reference so a move can happen; moves nothing itself", "Deletes x", "Copies x then clears it"], a: 1,
        e: "std::move is only a cast. The real work happens in whichever move constructor or move assignment then receives it." },
      { q: "What happens here?", code: "auto a = std::make_unique<Order>();\nauto b = a;",
        o: ["b and a share the Order", "b gets a deep copy", "Compile error: unique_ptr can't be copied", "a becomes null"], a: 2,
        e: "unique_ptr has exactly one owner, so its copy constructor is deleted. Write auto b = std::move(a); to transfer ownership; a is then null." },
      { q: "Default choice for an object you must heap-allocate?",
        o: ["Raw pointer with new", "std::shared_ptr", "std::unique_ptr", "std::weak_ptr"], a: 2,
        e: "unique_ptr costs the same as a raw pointer. shared_ptr adds an atomic reference count, which matters on hot paths. Reach for it only when ownership is truly shared." },
      { q: "After std::string b = std::move(a); what can you rely on about a?",
        o: ["It still holds the original text", "It is empty", "It is valid but in an unspecified state: you may assign to it or destroy it", "Using it is undefined behaviour"], a: 2,
        e: "Moved-from standard library objects are valid but unspecified. In practice a std::string is usually empty, but don't depend on it." },
      { q: "Two objects hold shared_ptrs to each other. What happens when nothing else refers to them?",
        o: ["Both are freed", "Neither is freed: a leak", "Crash", "Compile error"], a: 1,
        e: "Each keeps the other's count at 1. Break the cycle by making one side a std::weak_ptr." }
    ],
    6: [
      { q: "You know you will push_back 1,000,000 elements. What avoids repeated reallocations?",
        o: ["v.resize(1000000) then push_back", "v.reserve(1000000) first", "Use std::list", "Nothing, it's automatic"], a: 1,
        e: "reserve allocates capacity once without creating elements. resize would create a million elements and push_back would then add after them." },
      { q: "You hold an iterator into a vector, then call push_back. Is the iterator still safe?",
        o: ["Always", "Never", "Only if the push_back did not reallocate (size stayed under capacity)", "Only for const iterators"], a: 2,
        e: "A reallocation moves every element, invalidating all iterators, pointers and references into the vector." },
      { q: "What is wrong?", code: "std::function<int()> make() {\n  int qty = 10;\n  return [&] { return qty; };\n}",
        o: ["Nothing", "The lambda captures qty by reference, and qty dies when make() returns", "Lambdas can't be returned", "Missing return type"], a: 1,
        e: "[&] stores a reference to a local that no longer exists. Capture by value with [=] or [qty]." },
      { q: "How do C++ templates differ from Java generics?",
        o: ["They are the same", "C++ generates separate code for each type at compile time; Java erases types to Object", "C++ templates are resolved at runtime", "C++ templates only work with classes"], a: 1,
        e: "Instantiation per type allows full inlining and no boxing, which is why std::vector<int> is fast. The cost is longer compile times and verbose errors." },
      { q: "std::map vs std::unordered_map for order lookup by id?",
        o: ["Same performance", "map is a sorted tree, O(log n); unordered_map is a hash table, average O(1)", "map is a hash table; unordered_map is a list", "unordered_map keeps keys sorted"], a: 1,
        e: "Use map when you need ordering (e.g. price levels in an order book), unordered_map for fast lookup by key." }
    ],
    7: [
      { q: "You delete a Derived object through a Base* and Base's destructor isn't virtual. Result?",
        o: ["Works fine", "Undefined behaviour: typically only Base's destructor runs", "Compile error", "Both destructors always run"], a: 1,
        e: "Any class meant to be used polymorphically needs a virtual destructor." },
      { q: "A function takes Base by value and you pass a Derived. What happens?",
        o: ["Dynamic dispatch still works", "Object slicing: only the Base part is copied", "Compile error", "The Derived is moved"], a: 1,
        e: "Pass polymorphic objects by reference or pointer. By value, the derived parts are cut off and virtual calls hit Base's versions." },
      { q: "Why are virtual calls avoided in hot trading paths?",
        o: ["They are illegal in C++20", "They go through a vtable lookup and usually can't be inlined", "They allocate memory", "They throw exceptions"], a: 1,
        e: "The indirect call itself is cheap, but losing inlining blocks other optimisations. Templates (static polymorphism) are a common replacement." },
      { q: "Why mark a move constructor noexcept?",
        o: ["It's required syntax", "std::vector only moves elements on reallocation if the move can't throw; otherwise it copies", "It makes the class abstract", "To disable exceptions program-wide"], a: 1,
        e: "vector must keep its strong exception guarantee, so it uses std::move_if_noexcept. Without noexcept, every growth copies every element." },
      { q: "Iterating over 1M orders: std::vector<Order> or std::list<Order>?",
        o: ["list, insertions are O(1)", "vector, elements are contiguous so the CPU cache and prefetcher work well", "Same speed", "list, it uses less memory"], a: 1,
        e: "A list node can be anywhere on the heap, so each step risks a cache miss. Contiguous data is the single biggest low-latency habit to learn." }
    ]
  },

  cheats: [
    { topic: "Build and run", py: "python main.py", java: "javac Main.java && java Main", cpp: "g++ -std=c++20 -Wall -Wextra main.cpp -o main\n./main", why: "C++ compiles to a native binary ahead of time. No VM, no interpreter." },
    { topic: "Variable", py: "qty = 10", java: "int qty = 10;", cpp: "int qty{10};\nauto px = 101.5;", why: "Braces block narrowing. auto infers the type at compile time; it is still statically typed." },
    { topic: "Constant", py: "TICK = 0.01  # by convention", java: "static final double TICK = 0.01;", cpp: "constexpr double tick{0.01};", why: "constexpr is evaluated at compile time and costs nothing at runtime." },
    { topic: "String", py: "s = \"AAPL\"", java: "String s = \"AAPL\";", cpp: "std::string s{\"AAPL\"};\nstd::string_view v{s};", why: "std::string is mutable and owns its chars. string_view is a cheap read-only window." },
    { topic: "List / array", py: "px = [1.0, 2.0]\npx.append(3.0)", java: "List<Double> px = new ArrayList<>();\npx.add(3.0);", cpp: "std::vector<double> px{1.0, 2.0};\npx.push_back(3.0);", why: "vector stores doubles inline, with no boxing, unlike List<Double>." },
    { topic: "Dict / map", py: "book = {}\nbook[42] = order", java: "Map<Integer, Order> book = new HashMap<>();", cpp: "std::unordered_map<int, Order> book;\nbook[42] = order;", why: "operator[] inserts a default value if the key is missing. Use find() or contains() to only check." },
    { topic: "Loop over items", py: "for o in orders:", java: "for (Order o : orders)", cpp: "for (const auto& o : orders)", why: "Without the &, each element is copied. const auto& is the default." },
    { topic: "Function param", py: "def f(orders):", java: "void f(List<Order> orders)", cpp: "void f(const std::vector<Order>& orders)", why: "Pass-by-value copies in C++. Big read-only arguments go by const&." },
    { topic: "Object on heap", py: "o = Order()", java: "Order o = new Order();", cpp: "Order o{};  // stack, preferred\nauto p = std::make_unique<Order>();", why: "Prefer stack values. Heap only when size or lifetime demands it." },
    { topic: "Null / maybe", py: "return None", java: "return Optional.empty();", cpp: "return std::nullopt;  // std::optional<T>", why: "Same idea as Java's Optional, but with no heap allocation." },
    { topic: "Cleanup", py: "with open(p) as f:", java: "try (var f = new FileReader(p))", cpp: "std::ifstream f{p};  // closes in destructor", why: "RAII: every object cleans up at end of scope. No finally needed." },
    { topic: "Interface", py: "class Strat(ABC):\n  @abstractmethod", java: "interface Strat { void on(Tick t); }", cpp: "struct Strat {\n  virtual ~Strat() = default;\n  virtual void on(const Tick&) = 0;\n};", why: "Pure virtual = abstract. Always give a polymorphic base a virtual destructor." },
    { topic: "Lambda", py: "key=lambda o: o.px", java: "o -> o.px", cpp: "[](const Order& o) { return o.px; }", why: "The [] lists captures. [&] by reference, [=] by value; watch lifetimes." },
    { topic: "Generics", py: "def first(xs): ...", java: "<T> T first(List<T> xs)", cpp: "template <typename T>\nT first(const std::vector<T>& xs);", why: "Templates generate code per type at compile time. Define them in headers." },
    { topic: "Integer overflow", py: "Arbitrary precision", java: "Wraps around silently", cpp: "Signed overflow is undefined behaviour", why: "Use std::int64_t for quantities and prices in ticks, and check bounds." }
  ],

  setup: [
    { h: "Install a compiler", body: "Linux: `sudo apt install g++ cmake gdb`. macOS: `xcode-select --install`, then `brew install cmake`. Windows: use WSL with the Linux steps, or Visual Studio with the C++ workload.", code: "g++ --version\ncmake --version" },
    { h: "Compile with warnings and sanitizers", body: "These flags turn many silent bugs into loud errors. Keep them on for every exercise this week.", code: "g++ -std=c++20 -Wall -Wextra -Wpedantic -Wshadow \\\n    -g -O0 -fsanitize=address,undefined \\\n    main.cpp -o main" },
    { h: "Minimal CMake project", body: "Most firms build with CMake (or Bazel). This is enough for all seven days. Save as `CMakeLists.txt`.", code: "cmake_minimum_required(VERSION 3.20)\nproject(cppweek CXX)\nset(CMAKE_CXX_STANDARD 20)\nset(CMAKE_CXX_STANDARD_REQUIRED ON)\nadd_compile_options(-Wall -Wextra -Wpedantic)\nadd_executable(app main.cpp price.cpp)" },
    { h: "Build with CMake", body: "Build in a separate folder so generated files stay out of your source tree.", code: "cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug\ncmake --build build\n./build/app" },
    { h: "Debug with gdb", body: "Break, step and inspect. On macOS use `lldb`; the commands are nearly the same.", code: "gdb ./build/app\n(gdb) break main\n(gdb) run\n(gdb) next      # step over\n(gdb) print qty\n(gdb) bt        # call stack" },
    { h: "Benchmark properly", body: "Debug builds are slow. Time only optimised builds or you will measure the wrong thing.", code: "cmake -S . -B rel -DCMAKE_BUILD_TYPE=Release\ncmake --build rel" }
  ]
};
