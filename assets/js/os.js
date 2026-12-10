/* Operating System (T2418302) quiz logic and question data */
        // ============================================================================
        // COMPLETE 75-QUESTION DATASET (2024 PYQs, 2025 PYQs, Set 1, Set 2)
        // ============================================================================
        const ALL_QUESTIONS = [
            // ---------------- CATEGORY 1: 2024 ODD EXAM PYQs (Q1 - Q10) ----------------
            {
                id: 1,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'Match the Following',
                question: 'Match the following file system types with their features:',
                matchTable: {
                    colA: ['A. FAT32', 'B. NTFS', 'C. EXT4'],
                    colB: [
                        '1. Supports large volumes and long filenames',
                        '2. Supports file permissions and encryption',
                        '3. Default file system for many Linux distributions'
                    ]
                },
                options: [
                    'A-1, B-2, C-3',
                    'A-2, B-1, C-3',
                    'A-3, B-2, C-1',
                    'A-1, B-3, C-2'
                ],
                correct: 0,
                explanation: 'FAT32 supports basic volumes and long filenames (1); Windows NTFS adds security permissions and encryption (2); EXT4 is the standard default file system for Linux distributions (3).'
            },
            {
                id: 2,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'True / False',
                question: 'The operating system is responsible for managing hardware resources. (True/False)',
                options: ['True', 'False'],
                correct: 0,
                explanation: 'True. A primary role of an Operating System is acting as a resource manager for CPU, memory, disk space, and I/O peripherals.'
            },
            {
                id: 3,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'True / False',
                question: 'A process can be in only one state at a time. (True/False)',
                options: ['True', 'False'],
                correct: 0,
                explanation: 'True. At any given instant, a single process can only be in one discrete state (New, Ready, Running, Waiting, or Terminated).'
            },
            {
                id: 4,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: 'The ______ is responsible for managing the hardware resources of a computer.',
                options: ['kernel', 'user interface', 'application layer', 'compiler'],
                correct: 0,
                explanation: 'The kernel is the core component of the OS having privileged access to manage CPU, RAM, and hardware devices.'
            },
            {
                id: 5,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: 'A ______ occurs when multiple processes are waiting for each other to release resources.',
                options: ['deadlock', 'paging', 'swapping', 'context switch'],
                correct: 0,
                explanation: 'A deadlock occurs when a circular chain of processes each holds a resource needed by the next process in the chain.'
            },
            {
                id: 6,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: 'The concept of ______ allows multiple processes to share CPU time.',
                options: ['Multitasking', 'Multiprocessing', 'Multithreading', 'Spooling'],
                correct: 0,
                explanation: 'Multitasking (Time-Sharing) allows multiple processes to share a single CPU by rapidly switching between them using time slices.'
            },
            {
                id: 7,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'MCQ',
                question: 'Which of the following is NOT a function of an operating system?',
                options: [
                    'Memory Management',
                    'File System Management',
                    'Database Management',
                    'Device Management'
                ],
                correct: 2,
                explanation: 'Database Management is performed by application/DBMS software (like MySQL or Oracle), not by the core operating system.'
            },
            {
                id: 8,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'MCQ',
                question: 'What is the main purpose of an interrupt in an operating system?',
                options: [
                    'To start a new process',
                    'To handle events that need immediate attention',
                    'To allocate memory',
                    'To switch between user and kernel mode'
                ],
                correct: 1,
                explanation: 'An interrupt signals the CPU to pause its current activity and immediately execute an Interrupt Service Routine (ISR) for high-priority events.'
            },
            {
                id: 9,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'Match the Following',
                question: 'Match the following CPU scheduling terms with their descriptions:',
                matchTable: {
                    colA: [
                        '1. First-Come, First-Served (FCFS)',
                        '2. Shortest Job Next (SJN)',
                        '3. Round Robin (RR)',
                        '4. Priority Scheduling'
                    ],
                    colB: [
                        'A. Each process is assigned a priority, and the highest priority processes are executed first.',
                        'B. Processes are executed in the order they arrive in the ready queue.',
                        'C. The process with the smallest execution time is selected next.',
                        'D. Each process is assigned a fixed time slice in a cyclic order.'
                    ]
                },
                options: [
                    '1-B, 2-C, 3-D, 4-A',
                    '1-A, 2-B, 3-C, 4-D',
                    '1-B, 2-D, 3-C, 4-A',
                    '1-C, 2-B, 3-D, 4-A'
                ],
                correct: 0,
                explanation: 'FCFS executes in arrival order (1-B); SJN selects smallest burst time (2-C); Round Robin uses cyclic time slices (3-D); Priority runs highest priority first (4-A).'
            },
            {
                id: 10,
                category: '2024',
                categoryLabel: '2024 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: 'The ______ is the core component of an operating system that manages system resources and communication between hardware and software.',
                options: ['kernel', 'shell', 'interface', 'bootloader'],
                correct: 0,
                explanation: 'The kernel sits directly above the hardware and mediates all software requests via system calls.'
            },

            // ---------------- CATEGORY 2: 2025 ODD EXAM PYQs (Q11 - Q20) ----------------
            {
                id: 11,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: 'The process of switching the CPU from one process to another is called ______.',
                options: ['Deadlock', 'Context Switch', 'Paging', 'Segmentation'],
                correct: 1,
                explanation: 'Context Switching saves the state of the old process into its PCB and loads the saved state of the new process.'
            },
            {
                id: 12,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Match the Following',
                question: 'Match the following Page Replacement Algorithms with their rules:',
                matchTable: {
                    colA: ['1. FIFO', '2. LRU', '3. Optimal'],
                    colB: [
                        'A. Page not used for longest time',
                        'B. Oldest page replaced',
                        'C. Page not needed in future'
                    ]
                },
                options: [
                    '1-B, 2-A, 3-C',
                    '1-A, 2-B, 3-C',
                    '1-B, 2-C, 3-A',
                    '1-C, 2-A, 3-B'
                ],
                correct: 0,
                explanation: 'FIFO replaces the oldest page brought into memory (1-B); LRU replaces the least recently used page (2-A); Optimal replaces the page not needed for longest time in future (3-C).'
            },
            {
                id: 13,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Odd One Out',
                question: 'Choose the Odd one out from the following:',
                options: ['Batch OS', 'Time Sharing OS', 'Multiprocessing OS', 'MS-Word'],
                correct: 3,
                explanation: 'MS-Word is an application software (word processor), whereas Batch OS, Time Sharing OS, and Multiprocessing OS are types of Operating Systems.'
            },
            {
                id: 14,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: '______ holds process information like state, program counter, etc.',
                options: ['PCB', 'Scheduler', 'Context Switch', 'Cache'],
                correct: 0,
                explanation: 'The Process Control Block (PCB) is a data structure containing the process state, program counter, CPU registers, and memory limits.'
            },
            {
                id: 15,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'True / False',
                question: '(True/False): FCFS is a preemptive scheduling algorithm.',
                options: ['True', 'False'],
                correct: 1,
                explanation: 'False. First-Come, First-Served (FCFS) is strictly non-preemptive; once a process gets the CPU, it keeps it until it finishes or blocks for I/O.'
            },
            {
                id: 16,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'MCQ',
                question: 'Which of the following is NOT a file access method?',
                options: ['Sequential', 'Direct', 'Indexed', 'Paging'],
                correct: 3,
                explanation: 'Paging is a memory management scheme, whereas Sequential, Direct, and Indexed are file access methods.'
            },
            {
                id: 17,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: '______ algorithm uses time quantum.',
                options: ['FCFS', 'Round Robin', 'Priority', 'SJF'],
                correct: 1,
                explanation: 'Round Robin (RR) scheduling assigns a fixed time slice (time quantum) to each process in a circular queue.'
            },
            {
                id: 18,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Fill in the Blank',
                question: 'A process in the ______ state is currently using the CPU.',
                options: ['Waiting', 'Ready', 'Running', 'New'],
                correct: 2,
                explanation: 'When a process is dispatched to the CPU and its instructions are actively executing, it is in the Running state.'
            },
            {
                id: 19,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'Match the Following',
                question: 'Match the following CPU scheduling metrics with their definitions:',
                matchTable: {
                    colA: [
                        '1. Throughput',
                        '2. Turnaround Time',
                        '3. Waiting Time',
                        '4. Response Time'
                    ],
                    colB: [
                        'A. Average waiting time / time spent in ready queue',
                        'B. Jobs completed per unit time',
                        'C. Completion time - arrival time',
                        'D. Time from request to first response'
                    ]
                },
                options: [
                    '1-B, 2-C, 3-A, 4-D',
                    '1-C, 2-B, 3-A, 4-D',
                    '1-B, 2-A, 3-C, 4-D',
                    '1-D, 2-C, 3-A, 4-B'
                ],
                correct: 0,
                explanation: 'Throughput = Jobs completed per unit time (1-B); Turnaround Time = Completion time - Arrival time (2-C); Waiting Time = Time in ready queue (3-A); Response Time = Request to first response (4-D).'
            },
            {
                id: 20,
                category: '2025',
                categoryLabel: '2025 Odd Exam PYQ',
                type: 'True / False',
                question: '(True/False): Segmentation divides memory into fixed-size blocks.',
                options: ['True', 'False'],
                correct: 1,
                explanation: 'False. Paging divides memory into fixed-size blocks (pages/frames). Segmentation divides memory into variable-sized logical units (segments).'
            },

            // ---------------- CATEGORY 3: PRACTICE SET 1 (Q21 - Q45) ----------------
            {
                id: 21,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which of the following scheduling algorithms gives the minimum average waiting time?',
                options: ['FCFS', 'SJF', 'Round Robin', 'Priority'],
                correct: 1,
                explanation: 'Shortest Job First (SJF) is provably optimal for minimizing the average waiting time of a given set of processes.'
            },
            {
                id: 22,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: "Belady's Anomaly occurs in which page replacement algorithm?",
                options: ['LRU', 'Optimal', 'FIFO', 'Both LRU and Optimal'],
                correct: 2,
                explanation: "Belady's Anomaly (where increasing the number of page frames results in more page faults) occurs in First-In, First-Out (FIFO) page replacement."
            },
            {
                id: 23,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'A situation where a low-priority process waits indefinitely for the CPU is called ______.',
                options: ['Deadlock', 'Starvation', 'Paging', 'Thrashing'],
                correct: 1,
                explanation: 'Starvation (indefinite blocking) happens when a stream of higher-priority processes prevents a low-priority process from ever acquiring the CPU.'
            },
            {
                id: 24,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'The technique of gradually increasing the priority of processes that wait in the system for a long time is called ______.',
                options: ['Swapping', 'Aging', 'Caching', 'Spooling'],
                correct: 1,
                explanation: 'Aging prevents starvation in priority scheduling by periodically boosting a waiting process’s priority.'
            },
            {
                id: 25,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which hardware component translates a logical address generated by the CPU into a physical address?',
                options: ['ALU', 'MMU', 'PCB', 'DMA'],
                correct: 1,
                explanation: 'The Memory Management Unit (MMU) is the hardware device that maps virtual/logical addresses to physical RAM addresses at runtime.'
            },
            {
                id: 26,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'When a process spends more time paging (swapping pages in and out) than executing instructions, the condition is known as ______.',
                options: ['Deadlock', 'Thrashing', 'Context Switching', 'Spooling'],
                correct: 1,
                explanation: 'Thrashing occurs when processes do not have enough frames to hold their working set, causing continuous page faults and severe drop in CPU utilization.'
            },
            {
                id: 27,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'True / False',
                question: '(True/False): Paging suffers from external fragmentation.',
                options: ['True', 'False'],
                correct: 1,
                explanation: 'False. Paging completely eliminates external fragmentation because any free frame can be allocated to any page. It only has minor internal fragmentation in the final frame.'
            },
            {
                id: 28,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which scheduler controls the degree of multiprogramming?',
                options: ['Short-term scheduler', 'Long-term scheduler', 'Medium-term scheduler', 'Dispatcher'],
                correct: 1,
                explanation: 'The Long-term (Job) scheduler brings jobs from disk into main memory, directly determining the number of processes in memory (degree of multiprogramming).'
            },
            {
                id: 29,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'Medium-term scheduler is primarily based on the concept of ______.',
                options: ['Paging', 'Swapping', 'Thrashing', 'Segmentation'],
                correct: 1,
                explanation: 'The Medium-term scheduler swaps partially executed processes out of RAM to disk (and back in later) to manage memory load.'
            },
            {
                id: 30,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: "Banker's algorithm is used for ______.",
                options: ['Deadlock Prevention', 'Deadlock Avoidance', 'Deadlock Recovery', 'Mutual Exclusion'],
                correct: 1,
                explanation: "Dijkstra's Banker's Algorithm is a Deadlock Avoidance algorithm that checks whether granting a resource request leaves the system in a Safe State."
            },
            {
                id: 31,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which of the following is NOT a necessary condition for a deadlock to occur?',
                options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
                correct: 2,
                explanation: 'The 4 Coffman conditions are Mutual Exclusion, Hold and Wait, NO Preemption, and Circular Wait. Allowing preemption actually breaks deadlocks.'
            },
            {
                id: 32,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'When a process requests a page that is not currently present in main memory, a ______ occurs.',
                options: ['Segmentation fault', 'Page fault', 'Deadlock', 'Cache hit'],
                correct: 1,
                explanation: 'When the valid-invalid bit in the page table is invalid, the MMU triggers a Page Fault trap so the OS can fetch the page from disk.'
            },
            {
                id: 33,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which of the following is NOT shared by threads of the same process?',
                options: ['Code section', 'Data section', 'Stack and Registers', 'Open files'],
                correct: 2,
                explanation: 'Threads within the same process share code, global data, and open files, but each thread maintains its own independent execution stack and CPU registers.'
            },
            {
                id: 34,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'True / False',
                question: '(True/False): A system in a safe state can still be in a deadlock.',
                options: ['True', 'False'],
                correct: 1,
                explanation: 'False. A Safe State guarantees that there is a safe execution sequence for all processes to finish without deadlock. Only an Unsafe State can lead to a deadlock.'
            },
            {
                id: 35,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'What is the command interpreter in an Operating System commonly called?',
                options: ['Kernel', 'Shell', 'BIOS', 'Compiler'],
                correct: 1,
                explanation: 'The Shell (such as Bash, Zsh, or PowerShell) is the command interpreter that reads user commands and requests kernel execution.'
            },
            {
                id: 36,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Free space management in a disk or memory is implemented using ______.',
                options: ['Bitmaps (Bit vectors)', 'Linked List', 'Both Bitmaps and Linked List', 'None of these'],
                correct: 2,
                explanation: 'Operating systems track unallocated disk blocks or memory holes using either a Bitmap (1 bit per block) or a Linked List of free blocks.'
            },
            {
                id: 37,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'Fixed partitioning of memory primarily suffers from ______.',
                options: ['Internal fragmentation', 'External fragmentation', 'Deadlock', 'Starvation'],
                correct: 0,
                explanation: 'When a process smaller than a fixed partition is loaded into it, the leftover space inside that partition goes unused (Internal Fragmentation).'
            },
            {
                id: 38,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'In UNIX/Linux file systems, file metadata (permissions, size, disk block pointers) is stored in a data structure called ______.',
                options: ['FAT', 'Inode', 'PCB', 'MBR'],
                correct: 1,
                explanation: 'An Inode (Index Node) stores all file attributes and direct/indirect disk block pointers in UNIX and EXT file systems.'
            },
            {
                id: 39,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which system call is used in UNIX/Linux to create a new child process?',
                options: ['create()', 'new()', 'fork()', 'exec()'],
                correct: 2,
                explanation: 'The fork() system call creates a new child process by duplicating the calling parent process.'
            },
            {
                id: 40,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'The time interval from the submission of a process to the time of its completion is called ______.',
                options: ['Waiting time', 'Response time', 'Turnaround time', 'Throughput'],
                correct: 2,
                explanation: 'Turnaround Time (TAT) = Completion Time − Arrival Time, representing total time spent in the system.'
            },
            {
                id: 41,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'True / False',
                question: '(True/False): Shortest Remaining Time First (SRTF) is the preemptive version of Shortest Job First (SJF).',
                options: ['True', 'False'],
                correct: 0,
                explanation: 'True. In SRTF, if a new process arrives with a CPU burst shorter than the remaining time of the currently running process, it preempts the CPU.'
            },
            {
                id: 42,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which directory structure allows users to create subdirectories inside their own directories?',
                options: ['Single-level', 'Two-level', 'Tree-structured', 'Linear'],
                correct: 2,
                explanation: 'A Tree-structured directory organizes files and subdirectories into a hierarchical inverted tree starting from a root directory.'
            },
            {
                id: 43,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'MCQ',
                question: 'Which of the following is an example of an Open-Source Operating System?',
                options: ['Windows 11', 'MS-DOS', 'Linux', 'macOS'],
                correct: 2,
                explanation: 'Linux is a free, open-source operating system kernel whose source code can be modified and distributed by anyone.'
            },
            {
                id: 44,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'During the booting process, the diagnostic test run by the BIOS to check hardware is called ______.',
                options: ['MBR', 'POST', 'GRUB', 'Kernel'],
                correct: 1,
                explanation: 'POST (Power-On Self-Test) is executed by the BIOS firmware immediately upon powering on to verify RAM, keyboard, and storage.'
            },
            {
                id: 45,
                category: 'set1',
                categoryLabel: 'Practice Set 1',
                type: 'Fill in the Blank',
                question: 'If logical address space uses m bits and page size is 2^n bytes, then the high-order m - n bits designate the ______.',
                options: ['Frame offset', 'Page number', 'Segment limit', 'Physical address'],
                correct: 1,
                explanation: 'In a logical address of m bits, the lower n bits represent the page offset (d) and the upper m - n bits represent the page number (p).'
            },

            // ---------------- CATEGORY 4: PRACTICE SET 2 (Q46 - Q75) ----------------
            {
                id: 46,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'Which view of the Operating System focuses on maximizing resource utilization and acting as a resource allocator?',
                options: ['User View', 'System View', 'Application View', 'Network View'],
                correct: 1,
                explanation: 'From the System View, the OS interacts directly with hardware as a resource allocator and control program.'
            },
            {
                id: 47,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'Which type of Operating System is specifically designed for devices like Android and iOS smartphones focusing on power efficiency and touch interfaces?',
                options: ['Batch OS', 'Distributed OS', 'Mobile OS', 'Mainframe OS'],
                correct: 2,
                explanation: 'Mobile Operating Systems (Android, iOS) are tailored for smartphones and tablets with power management, sensors, and touch UI.'
            },
            {
                id: 48,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'Processes that are residing in main memory and are ready and waiting to execute are kept on a list called the ______.',
                options: ['Job Queue', 'Ready Queue', 'Device Queue', 'Execution Queue'],
                correct: 1,
                explanation: 'The Ready Queue holds all processes in RAM that are waiting to be dispatched to the CPU.'
            },
            {
                id: 49,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'In which multithreading model does a blocking system call by one thread block the entire process?',
                options: ['One-to-One', 'Many-to-Many', 'Many-to-One', 'Two-level Model'],
                correct: 2,
                explanation: 'In the Many-to-One model, many user threads map to a single kernel thread, so if one thread blocks in the kernel, no other thread in that process can run.'
            },
            {
                id: 50,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'Process execution consists of an alternating cycle of ______ and ______.',
                options: [
                    'Memory wait and Disk wait',
                    'CPU burst and I/O burst',
                    'Booting and Compiling',
                    'Paging and Segmentation'
                ],
                correct: 1,
                explanation: 'A running program alternates between CPU bursts (executing instructions) and I/O bursts (waiting for data transfer).'
            },
            {
                id: 51,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'Which scheduling algorithm divides the ready queue into several separate queues (e.g., foreground interactive and background batch)?',
                options: ['Round Robin', 'Shortest Job First', 'Multilevel Queue Scheduling', 'FCFS'],
                correct: 2,
                explanation: 'Multilevel Queue Scheduling partitions the ready queue into distinct queues, each having its own scheduling policy (like RR for foreground and FCFS for background).'
            },
            {
                id: 52,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'In a free-space management bitmap (bit vector), each block on disk is represented by:',
                options: ['A binary bit (0 or 1)', '2', '-1', 'NULL'],
                correct: 0,
                explanation: 'A bitmap uses a single binary bit per disk block (e.g., 1 = free, 0 = allocated).'
            },
            {
                id: 53,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'What is the solution to the problem of External Fragmentation in Variable Partitioning?',
                options: ['Swapping', 'Compaction', 'Thrashing', 'Spooling'],
                correct: 1,
                explanation: 'Compaction shuffles memory contents to place all free memory together into one large contiguous block.'
            },
            {
                id: 54,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: "Which file allocation method suffers from external fragmentation and difficulty in growing a file's size?",
                options: ['Linked Allocation', 'Indexed Allocation', 'Contiguous Allocation', 'Hashed Allocation'],
                correct: 2,
                explanation: 'Contiguous Allocation requires consecutive disk blocks, leading to external fragmentation on disk and trouble expanding existing files.'
            },
            {
                id: 55,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'MCQ',
                question: 'The physical structure of a magnetic hard disk is divided into concentric circles called ______ and further subdivided into wedges called ______.',
                options: ['Pages and Frames', 'Tracks and Sectors', 'Segments and Blocks', 'Clusters and Inodes'],
                correct: 1,
                explanation: 'Hard disk platters are physically divided into concentric rings (Tracks) and subdivided into fixed-size units (Sectors).'
            },
            {
                id: 56,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'An I/O-bound process typically has many short ______ bursts, whereas a CPU-bound process has a few very long ______ bursts.',
                options: ['CPU, CPU', 'Memory, Disk', 'I/O, Kernel', 'Page, Frame'],
                correct: 0,
                explanation: 'An I/O-bound process spends most of its time doing I/O and has many short CPU bursts; a CPU-bound process performs heavy computation with long CPU bursts.'
            },
            {
                id: 57,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'In Inter-Process Communication (IPC), the ______ system is faster than message passing once set up.',
                options: ['Shared Memory', 'Pipe', 'Socket', 'Remote Procedure Call'],
                correct: 0,
                explanation: 'Shared Memory runs at native memory-access speeds because kernel intervention is only required when initially establishing the shared segment.'
            },
            {
                id: 58,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'The ______ module gives control of the CPU to the process selected by the short-term scheduler.',
                options: ['Dispatcher', 'Loader', 'Linker', 'Compiler'],
                correct: 0,
                explanation: 'The Dispatcher performs context switching, switches to user mode, and jumps to the proper location in the user program.'
            },
            {
                id: 59,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'The time taken by the dispatcher to stop one process and start another running is known as ______.',
                options: ['Dispatch Latency', 'Turnaround Time', 'Seek Time', 'Waiting Time'],
                correct: 0,
                explanation: 'Dispatch Latency is the overhead duration needed by the dispatcher to halt one process and start another.'
            },
            {
                id: 60,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: "In Banker's Algorithm, the formula to calculate the remaining resource requirement matrix is Need = ______ - ______.",
                options: ['Max, Allocation', 'Available, Max', 'Allocation, Available', 'Max, Available'],
                correct: 0,
                explanation: 'For any process i, Need[i] = Max[i] − Allocation[i].'
            },
            {
                id: 61,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'Wasted memory space that exists inside an allocated partition or page frame is called ______.',
                options: ['Internal Fragmentation', 'External Fragmentation', 'Compaction', 'Thrashing'],
                correct: 0,
                explanation: 'Internal Fragmentation is unused memory internal to an allocated block or frame.'
            },
            {
                id: 62,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'A file ______ such as .txt, .exe, or .c usually indicates the type of file and the operations permissible on it.',
                options: ['Extension', 'Pointer', 'Directory', 'Inode'],
                correct: 0,
                explanation: 'A file extension (following the dot in a filename) tells the OS what kind of data the file holds and which default application opens it.'
            },
            {
                id: 63,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Fill in the Blank',
                question: 'In ______ file allocation, each block of a file contains a pointer to the next disk block of the same file.',
                options: ['Linked', 'Contiguous', 'Indexed', 'Direct'],
                correct: 0,
                explanation: 'Linked Allocation treats a file as a linked list of scattered disk blocks where each block points to the next.'
            },
            {
                id: 64,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'True / False',
                question: '(True/False): Hard Real-Time Operating Systems allow frequent missed deadlines without any system failure.',
                options: ['True', 'False'],
                correct: 1,
                explanation: 'False. Hard Real-Time systems guarantee that critical tasks complete strictly on time; missing a deadline can cause catastrophic failure.'
            },
            {
                id: 65,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'True / False',
                question: '(True/False): In preemptive scheduling, the CPU can be forcibly taken away from a running process before it finishes its CPU burst.',
                options: ['True', 'False'],
                correct: 0,
                explanation: 'True. Preemptive schedulers interrupt running processes upon timer expiration or arrival of higher-priority tasks.'
            },
            {
                id: 66,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'True / False',
                question: '(True/False): A process waiting for an I/O device (such as a printer or disk) is placed in a Device Queue.',
                options: ['True', 'False'],
                correct: 0,
                explanation: 'True. Each I/O device maintains its own Device Queue of blocked processes waiting for I/O completion.'
            },
            {
                id: 67,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'True / False',
                question: "(True/False): Optimal Page Replacement algorithm suffers from Belady's Anomaly.",
                options: ['True', 'False'],
                correct: 1,
                explanation: "False. Stack-based algorithms like Optimal and LRU never suffer from Belady's Anomaly."
            },
            {
                id: 68,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'True / False',
                question: '(True/False): In a Single-Level Directory structure, two different users can easily create files with the exact same file name without any conflict.',
                options: ['True', 'False'],
                correct: 1,
                explanation: 'False. Because all files share one single root directory, every file must have a unique name, causing naming collisions.'
            },
            {
                id: 69,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'True / False',
                question: '(True/False): Direct (Relative) file access allows reading any block in arbitrary order without reading preceding blocks first.',
                options: ['True', 'False'],
                correct: 0,
                explanation: 'True. Direct access models disk storage, enabling immediate seek and read/write to any numbered block.'
            },
            {
                id: 70,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Match the Following',
                question: 'Match the System Call Categories with their UNIX Examples:',
                matchTable: {
                    colA: [
                        '1. Process Control',
                        '2. File Management',
                        '3. Communication'
                    ],
                    colB: [
                        'A. pipe(), shmget()',
                        'B. fork(), wait(), exit()',
                        'C. open(), read(), close()'
                    ]
                },
                options: [
                    '1-B, 2-C, 3-A',
                    '1-A, 2-C, 3-B',
                    '1-B, 2-A, 3-C',
                    '1-C, 2-B, 3-A'
                ],
                correct: 0,
                explanation: 'Process control uses fork(), wait(), exit() (1-B); File management uses open(), read(), close() (2-C); IPC uses pipe(), shmget() (3-A).'
            },
            {
                id: 71,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Match the Following',
                question: 'Match the Multithreading Models with their descriptions:',
                matchTable: {
                    colA: [
                        '1. Many-to-One',
                        '2. One-to-One',
                        '3. Many-to-Many'
                    ],
                    colB: [
                        'A. Multiplexes many user threads to an equal or smaller number of kernel threads',
                        'B. Many user threads mapped to a single kernel thread',
                        'C. Each user thread mapped to its own kernel thread'
                    ]
                },
                options: [
                    '1-B, 2-C, 3-A',
                    '1-C, 2-B, 3-A',
                    '1-B, 2-A, 3-C',
                    '1-A, 2-C, 3-B'
                ],
                correct: 0,
                explanation: 'Many-to-One maps many user threads to 1 kernel thread (1-B); One-to-One maps each user thread to a kernel thread (2-C); Many-to-Many multiplexes across a pool of kernel threads (3-A).'
            },
            {
                id: 72,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Match the Following',
                question: 'Match the File Allocation Methods with their key features:',
                matchTable: {
                    colA: [
                        '1. Contiguous Allocation',
                        '2. Linked Allocation',
                        '3. Indexed Allocation'
                    ],
                    colB: [
                        'A. Stores all block pointers of a file in a single index block',
                        'B. Requires only starting block address and length',
                        'C. Blocks scattered on disk connected via pointers; no external fragmentation'
                    ]
                },
                options: [
                    '1-B, 2-C, 3-A',
                    '1-A, 2-B, 3-C',
                    '1-B, 2-A, 3-C',
                    '1-C, 2-B, 3-A'
                ],
                correct: 0,
                explanation: 'Contiguous stores start block & length (1-B); Linked chains scattered blocks via pointers (2-C); Indexed brings pointers into an index block (3-A).'
            },
            {
                id: 73,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Odd One Out',
                question: 'Choose the Odd One Out from the following:',
                options: ['Mutual Exclusion', 'Hold and Wait', 'Circular Wait', 'Round Robin'],
                correct: 3,
                explanation: 'Round Robin is a CPU scheduling algorithm, whereas Mutual Exclusion, Hold and Wait, and Circular Wait are necessary conditions for Deadlock.'
            },
            {
                id: 74,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Odd One Out',
                question: 'Choose the Odd One Out from the following:',
                options: ['FIFO', 'LRU', 'Optimal', 'SJF'],
                correct: 3,
                explanation: 'SJF (Shortest Job First) is a CPU scheduling algorithm, while FIFO, LRU, and Optimal are Page Replacement algorithms.'
            },
            {
                id: 75,
                category: 'set2',
                categoryLabel: 'Practice Set 2',
                type: 'Odd One Out',
                question: 'Choose the Odd One Out from the following:',
                options: ['File Name', 'File Size', 'Creation Date', 'Page Table'],
                correct: 3,
                explanation: 'Page Table is a memory management data structure used for address translation, whereas File Name, File Size, and Creation Date are file attributes.'
            }
        ];

        // ============================================================================
        // APPLICATION STATE
        // ============================================================================
        let currentAppMode = 'quiz'; // 'quiz' or 'browse'
        let currentCategory = 'all'; // 'all', '2024', '2025', 'set1', 'set2'
        let activeQuestions = [...ALL_QUESTIONS];
        let currentIndex = 0;
        let userAnswers = {}; // { questionId: selectedOptionIndex }
        let showAllBrowseAnswers = false;

        // Timer state
        let elapsedSeconds = 0;
        let timerInterval = null;

        const CATEGORY_NAMES = {
            'all': 'Full Mock Test (All 75 Qs)',
            '2024': '2024 Odd Exam PYQs (10 Qs)',
            '2025': '2025 Odd Exam PYQs (10 Qs)',
            'set1': 'Practice Set 1: High-Probability (25 Qs)',
            'set2': 'Practice Set 2: Syllabus-Complete (30 Qs)',
            'retry': 'Retry Incorrect Questions'
        };

        // ============================================================================
        // INITIALIZATION & TIMER
        // ============================================================================
        window.addEventListener('DOMContentLoaded', () => {
            startTimer();
            selectCategory('all');
            setupKeyboardShortcuts();
        });

        function startTimer() {
            if (timerInterval) clearInterval(timerInterval);
            timerInterval = setInterval(() => {
                elapsedSeconds++;
                const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
                const secs = String(elapsedSeconds % 60).padStart(2, '0');
                document.getElementById('timerDisplay').textContent = `${mins}:${secs}`;
            }, 1000);
        }

        function resetTimer() {
            elapsedSeconds = 0;
            document.getElementById('timerDisplay').textContent = '00:00';
        }

        // ============================================================================
        // CATEGORY & MODE SELECTION
        // ============================================================================
        function selectCategory(cat) {
            currentCategory = cat;
            if (cat === 'all') {
                activeQuestions = [...ALL_QUESTIONS];
            } else {
                activeQuestions = ALL_QUESTIONS.filter(q => q.category === cat);
            }
            currentIndex = 0;
            updateCategoryTabStyles();

            if (currentAppMode === 'quiz') {
                renderActiveQuestion();
                renderPalette();
                updateStatsHeader();
            } else {
                renderBrowseView();
            }
        }

        function updateCategoryTabStyles() {
            document.querySelectorAll('.cat-tab').forEach(btn => {
                const isSelected = btn.getAttribute('data-cat') === currentCategory;
                if (isSelected) {
                    btn.className = 'cat-tab whitespace-nowrap px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all bg-indigo-600 text-white shadow-sm shadow-indigo-500/30';
                } else {
                    btn.className = 'cat-tab whitespace-nowrap px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700';
                }
            });
            document.getElementById('currentCategoryBadge').textContent = CATEGORY_NAMES[currentCategory] || 'Custom Set';
        }

        function switchAppMode(mode) {
            currentAppMode = mode;
            const quizView = document.getElementById('quizView');
            const browseView = document.getElementById('browseView');
            const quizBtn = document.getElementById('modeQuizBtn');
            const browseBtn = document.getElementById('modeBrowseBtn');

            if (mode === 'quiz') {
                quizView.classList.remove('hidden');
                browseView.classList.add('hidden');
                quizBtn.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm';
                browseBtn.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white';
                renderActiveQuestion();
                renderPalette();
                updateStatsHeader();
            } else {
                quizView.classList.add('hidden');
                browseView.classList.remove('hidden');
                browseBtn.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm';
                quizBtn.className = 'px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white';
                renderBrowseView();
            }
        }

        // ============================================================================
        // RENDER ACTIVE QUESTION (QUIZ VIEW)
        // ============================================================================
        function renderActiveQuestion() {
            if (!activeQuestions.length) return;
            const q = activeQuestions[currentIndex];
            const hasAnswered = userAnswers.hasOwnProperty(q.id);
            const selectedOption = userAnswers[q.id];

            // Header counters
            document.getElementById('qIndexDisplay').textContent = currentIndex + 1;
            document.getElementById('qTotalDisplay').textContent = activeQuestions.length;
            document.getElementById('qGlobalIdDisplay').textContent = `#Q${q.id} • ${q.categoryLabel} • 2 Marks`;
            document.getElementById('questionTypeBadge').textContent = q.type;
            document.getElementById('questionText').textContent = q.question;

            // Matching Table (if present)
            const matchingBox = document.getElementById('matchingBox');
            if (q.matchTable) {
                matchingBox.classList.remove('hidden');
                const colAHtml = q.matchTable.colA.map(item => `<div class="py-1 font-semibold text-slate-800 dark:text-slate-200">${item}</div>`).join('');
                const colBHtml = q.matchTable.colB.map(item => `<div class="py-1 text-slate-600 dark:text-slate-300">${item}</div>`).join('');
                matchingBox.innerHTML = `
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <div class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">Column A</div>
                            <div class="divide-y divide-slate-200/70 dark:divide-slate-700/60">${colAHtml}</div>
                        </div>
                        <div>
                            <div class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">Column B</div>
                            <div class="divide-y divide-slate-200/70 dark:divide-slate-700/60">${colBHtml}</div>
                        </div>
                    </div>
                `;
            } else {
                matchingBox.classList.add('hidden');
                matchingBox.innerHTML = '';
            }

            // Render Options
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            const letters = ['A', 'B', 'C', 'D'];

            q.options.forEach((optText, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.disabled = hasAnswered;

                let btnStyle = 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:bg-indigo-50/60 dark:hover:bg-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 text-slate-800 dark:text-slate-200';
                let badgeStyle = 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700';
                let trailingIcon = '';

                if (hasAnswered) {
                    if (idx === q.correct) {
                        btnStyle = 'border-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-950 dark:text-emerald-200 font-semibold ring-1 ring-emerald-500/40';
                        badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
                        trailingIcon = '<i class="fa-solid fa-circle-check text-emerald-500 text-lg ml-auto"></i>';
                    } else if (idx === selectedOption && selectedOption !== q.correct) {
                        btnStyle = 'border-rose-500 bg-rose-500/10 dark:bg-rose-500/15 text-rose-950 dark:text-rose-200 font-semibold ring-1 ring-rose-500/40';
                        badgeStyle = 'bg-rose-600 text-white border-rose-600';
                        trailingIcon = '<i class="fa-solid fa-circle-xmark text-rose-500 text-lg ml-auto"></i>';
                    } else {
                        btnStyle = 'border-slate-200/60 dark:border-slate-800/60 bg-slate-50/30 dark:bg-slate-900/30 text-slate-400 dark:text-slate-500 opacity-75';
                    }
                }

                btn.className = `option-btn w-full text-left p-3.5 sm:p-4 rounded-xl border-2 flex items-center gap-3.5 text-sm sm:text-base ${btnStyle}`;
                btn.innerHTML = `
                    <span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 ${badgeStyle}">
                        ${letters[idx]}
                    </span>
                    <span class="leading-snug">${optText}</span>
                    ${trailingIcon}
                `;

                btn.onclick = () => selectAnswer(q.id, idx);
                optionsContainer.appendChild(btn);
            });

            // Explanation Box
            const expBox = document.getElementById('explanationBox');
            if (hasAnswered) {
                const isCorrect = selectedOption === q.correct;
                expBox.classList.remove('hidden');
                if (isCorrect) {
                    expBox.className = 'mt-6 rounded-xl p-4 sm:p-5 border bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70';
                    document.getElementById('explanationIcon').className = 'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-emerald-600 text-white';
                    document.getElementById('explanationIcon').innerHTML = '<i class="fa-solid fa-check text-xs"></i>';
                    document.getElementById('explanationTitle').className = 'font-bold text-sm sm:text-base text-emerald-800 dark:text-emerald-300';
                    document.getElementById('explanationTitle').textContent = 'Correct Answer! (+2 Marks)';
                } else {
                    expBox.className = 'mt-6 rounded-xl p-4 sm:p-5 border bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/70';
                    document.getElementById('explanationIcon').className = 'w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-rose-600 text-white';
                    document.getElementById('explanationIcon').innerHTML = '<i class="fa-solid fa-xmark text-xs"></i>';
                    document.getElementById('explanationTitle').className = 'font-bold text-sm sm:text-base text-rose-800 dark:text-rose-300';
                    document.getElementById('explanationTitle').textContent = `Incorrect — Correct Answer: Option ${letters[q.correct]} (${q.options[q.correct]})`;
                }
                document.getElementById('explanationText').textContent = q.explanation;
            } else {
                expBox.classList.add('hidden');
            }

            // Prev / Next buttons state
            document.getElementById('prevBtn').disabled = currentIndex === 0;
            const nextBtn = document.getElementById('nextBtn');
            if (currentIndex === activeQuestions.length - 1) {
                nextBtn.innerHTML = 'Finish<i class="fa-solid fa-flag-checkered ml-1.5"></i>';
            } else {
                nextBtn.innerHTML = 'Next<i class="fa-solid fa-arrow-right ml-1.5"></i>';
            }
        }

        function selectAnswer(questionId, optionIdx) {
            if (userAnswers.hasOwnProperty(questionId)) return;
            userAnswers[questionId] = optionIdx;
            renderActiveQuestion();
            renderPalette();
            updateStatsHeader();
        }

        function navigateQuestion(delta) {
            const nextIdx = currentIndex + delta;
            if (nextIdx >= 0 && nextIdx < activeQuestions.length) {
                currentIndex = nextIdx;
                renderActiveQuestion();
                renderPalette();
            } else if (nextIdx >= activeQuestions.length) {
                showSummaryModal();
            }
        }

        function jumpToQuestion(index) {
            currentIndex = index;
            renderActiveQuestion();
            renderPalette();
        }

        // ============================================================================
        // RENDER PALETTE & STATS
        // ============================================================================
        function renderPalette() {
            const grid = document.getElementById('paletteGrid');
            grid.innerHTML = '';

            activeQuestions.forEach((q, idx) => {
                const btn = document.createElement('button');
                const isCurrent = idx === currentIndex;
                const hasAnswered = userAnswers.hasOwnProperty(q.id);
                const isCorrect = hasAnswered && userAnswers[q.id] === q.correct;

                let cellStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400';

                if (hasAnswered) {
                    if (isCorrect) {
                        cellStyle = 'bg-emerald-500 text-white font-bold border-emerald-600 shadow-sm';
                    } else {
                        cellStyle = 'bg-rose-500 text-white font-bold border-rose-600 shadow-sm';
                    }
                }

                if (isCurrent) {
                    cellStyle += ' ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 font-extrabold';
                    if (!hasAnswered) {
                        cellStyle = 'bg-indigo-600 text-white font-extrabold border-indigo-600 ring-2 ring-indigo-400 ring-offset-2 dark:ring-offset-slate-900';
                    }
                }

                btn.className = `h-9 rounded-lg text-xs transition-all flex items-center justify-center ${cellStyle}`;
                btn.textContent = idx + 1;
                btn.onclick = () => jumpToQuestion(idx);
                grid.appendChild(btn);
            });
        }

        function updateStatsHeader() {
            let answered = 0;
            let correct = 0;
            let wrong = 0;

            activeQuestions.forEach(q => {
                if (userAnswers.hasOwnProperty(q.id)) {
                    answered++;
                    if (userAnswers[q.id] === q.correct) correct++;
                    else wrong++;
                }
            });

            const total = activeQuestions.length;
            const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
            const progressPct = total > 0 ? Math.round((answered / total) * 100) : 0;

            document.getElementById('correctCountEl').textContent = correct;
            document.getElementById('wrongCountEl').textContent = wrong;
            document.getElementById('accuracyEl').textContent = `${accuracy}%`;
            document.getElementById('answeredCountLabel').textContent = `${answered} / ${total} Answered`;
            document.getElementById('progressBar').style.width = `${progressPct}%`;

            // Show or hide "Retry Incorrect" button
            const retryWrap = document.getElementById('retryWrongWrap');
            if (wrong > 0) {
                retryWrap.classList.remove('hidden');
                document.getElementById('wrongRetryCount').textContent = wrong;
            } else {
                retryWrap.classList.add('hidden');
            }
        }

        // ============================================================================
        // SHUFFLE, RESET & RETRY INCORRECT
        // ============================================================================
        function shuffleCurrentQuiz() {
            for (let i = activeQuestions.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [activeQuestions[i], activeQuestions[j]] = [activeQuestions[j], activeQuestions[i]];
            }
            currentIndex = 0;
            if (currentAppMode === 'quiz') {
                renderActiveQuestion();
                renderPalette();
            } else {
                renderBrowseView();
            }
        }

        function resetCurrentQuiz() {
            activeQuestions.forEach(q => {
                delete userAnswers[q.id];
            });
            currentIndex = 0;
            resetTimer();
            renderActiveQuestion();
            renderPalette();
            updateStatsHeader();
        }

        function retryIncorrectOnly() {
            const wrongQuestions = activeQuestions.filter(q => userAnswers.hasOwnProperty(q.id) && userAnswers[q.id] !== q.correct);
            if (!wrongQuestions.length) return;

            wrongQuestions.forEach(q => {
                delete userAnswers[q.id];
            });

            currentCategory = 'retry';
            activeQuestions = wrongQuestions;
            currentIndex = 0;
            updateCategoryTabStyles();
            renderActiveQuestion();
            renderPalette();
            updateStatsHeader();
        }

        // ============================================================================
        // SUMMARY MODAL
        // ============================================================================
        function showSummaryModal() {
            let answered = 0;
            let correct = 0;
            let wrong = 0;

            activeQuestions.forEach(q => {
                if (userAnswers.hasOwnProperty(q.id)) {
                    answered++;
                    if (userAnswers[q.id] === q.correct) correct++;
                    else wrong++;
                }
            });

            const total = activeQuestions.length;
            const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
            const marksEarned = correct * 2;
            const maxMarks = total * 2;

            document.getElementById('modalCategorySub').textContent = `${CATEGORY_NAMES[currentCategory] || 'Custom Quiz'} • ${answered}/${total} Attempted`;
            document.getElementById('modalScoreMarks').textContent = `${marksEarned} / ${maxMarks}`;
            document.getElementById('modalCorrect').textContent = correct;
            document.getElementById('modalWrong').textContent = wrong;
            document.getElementById('modalAccuracy').textContent = `${accuracy}%`;

            let feedback = '';
            if (answered === 0) {
                feedback = 'You have not answered any questions yet. Try attempting a few questions first!';
            } else if (accuracy >= 90) {
                feedback = 'Outstanding! You have mastered the SBTE Operating System Group-A objective concepts.';
            } else if (accuracy >= 75) {
                feedback = 'Great job! Review the few missed questions to guarantee a full 20/20 score in Group A.';
            } else {
                feedback = 'Good effort! Use the "Retry Wrong Only" button or "Study Bank" mode to strengthen weak areas.';
            }
            document.getElementById('modalFeedbackMsg').textContent = feedback;

            const retryBtn = document.getElementById('modalRetryWrongBtn');
            if (wrong > 0) {
                retryBtn.classList.remove('hidden');
            } else {
                retryBtn.classList.add('hidden');
            }

            const modal = document.getElementById('summaryModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeSummaryModal() {
            const modal = document.getElementById('summaryModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // ============================================================================
        // STUDY / BROWSE MODE
        // ============================================================================
        function toggleAllBrowseAnswers() {
            showAllBrowseAnswers = !showAllBrowseAnswers;
            const btn = document.getElementById('toggleAnswersBtn');
            if (showAllBrowseAnswers) {
                btn.innerHTML = '<i class="fa-solid fa-eye-slash mr-1.5"></i>Hide All Answers';
            } else {
                btn.innerHTML = '<i class="fa-solid fa-eye mr-1.5"></i>Show All Answers';
            }
            renderBrowseView();
        }

        function renderBrowseView() {
            const container = document.getElementById('browseListContainer');
            const query = (document.getElementById('searchInput').value || '').trim().toLowerCase();
            const letters = ['A', 'B', 'C', 'D'];

            const filtered = activeQuestions.filter(q => {
                if (!query) return true;
                const inQ = q.question.toLowerCase().includes(query);
                const inOpt = q.options.some(o => o.toLowerCase().includes(query));
                const inExp = q.explanation.toLowerCase().includes(query);
                return inQ || inOpt || inExp;
            });

            if (!filtered.length) {
                container.innerHTML = `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-10 text-center border border-slate-200 dark:border-slate-800">
                        <i class="fa-solid fa-magnifying-glass text-3xl text-slate-400 mb-3"></i>
                        <p class="font-bold text-slate-700 dark:text-slate-200">No matching questions found</p>
                        <p class="text-xs text-slate-500 mt-1">Try searching for another keyword like "Deadlock", "PCB", "LRU", or "Paging".</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = filtered.map((q) => {
                let matchHtml = '';
                if (q.matchTable) {
                    const colA = q.matchTable.colA.map(i => `<div class="py-0.5 font-medium">${i}</div>`).join('');
                    const colB = q.matchTable.colB.map(i => `<div class="py-0.5 text-slate-600 dark:text-slate-400">${i}</div>`).join('');
                    matchHtml = `
                        <div class="my-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                            <div><div class="font-bold text-indigo-500 mb-1">Column A</div>${colA}</div>
                            <div><div class="font-bold text-indigo-500 mb-1">Column B</div>${colB}</div>
                        </div>
                    `;
                }

                const optionsHtml = q.options.map((opt, oIdx) => {
                    const isCorrect = oIdx === q.correct;
                    const highlight = (showAllBrowseAnswers && isCorrect)
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300';
                    return `
                        <div class="px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 ${highlight}">
                            <span class="font-bold">${letters[oIdx]}.</span>
                            <span>${opt}</span>
                            ${(showAllBrowseAnswers && isCorrect) ? '<i class="fa-solid fa-check text-emerald-500 ml-auto"></i>' : ''}
                        </div>
                    `;
                }).join('');

                return `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                                <span class="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                                    Q${q.id}
                                </span>
                                <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">${q.categoryLabel}</span>
                            </div>
                            <span class="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">${q.type}</span>
                        </div>
                        <h3 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">${q.question}</h3>
                        ${matchHtml}
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">${optionsHtml}</div>
                        <div class="${showAllBrowseAnswers ? '' : 'hidden'} browse-exp-${q.id} mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                            <span class="font-bold text-emerald-600 dark:text-emerald-400">Answer: Option ${letters[q.correct]} (${q.options[q.correct]})</span> — ${q.explanation}
                        </div>
                    </div>
                `;
            }).join('');
        }

        // ============================================================================
        // THEME TOGGLE & KEYBOARD SHORTCUTS
        // ============================================================================

        function setupKeyboardShortcuts() {
            window.addEventListener('keydown', (e) => {
                if (currentAppMode !== 'quiz') return;
                if (document.getElementById('summaryModal').classList.contains('flex')) return;

                if (e.key === 'ArrowRight') {
                    navigateQuestion(1);
                } else if (e.key === 'ArrowLeft') {
                    navigateQuestion(-1);
                } else if (['1', '2', '3', '4'].includes(e.key)) {
                    const idx = parseInt(e.key, 10) - 1;
                    const q = activeQuestions[currentIndex];
                    if (q && idx < q.options.length) {
                        selectAnswer(q.id, idx);
                    }
                }
            });
        }
    
