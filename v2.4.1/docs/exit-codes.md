---
title: "Exit Codes"
description: "What each numeric exit code from HEAL commands and scripts means."
reading_time: 2
updated: "Oct 4, 2026"
updated_iso: "2026-10-04T09:58:16.187Z"
authors: [{"name":"Samir Senapati","initials":"SS"},{"name":"Rageshwary S","initials":"RS"}]
heal_id: "f928e239-d50d-460b-96a5-afb55968ca0a"
---

## Exit Codes {#exit-codes}

The exit codes are numeric values returned by a command or a script has been executed. These codes provide information about the success or failure of the command or script. By convention, an exit code of 0 indicates success, and any non-zero exit code indicates an error or failure.

Exit codes are useful for scripting and automation purposes as they allow the calling program to determine the result of the executed command and take appropriate actions based on the outcome.

Exit codes are as follows:

1.  **Exit Code 0: Success (clean exit)**
    
    The container's main process completed successfully and exited cleanly with status 0. In the container lifecycle this is a purposely stopped container — one that finished its work or was gracefully shut down — not an error.
    
2.  **Exit Code 1: Application Error**
    
    The container was stopped due to an application error or incorrect reference in the image specification
    
3.  **Exit Code 125: Container failed to run error**
    
    The docker run command did not execute successfully
    
4.  **Exit Code 126: Command invoke error**
    
    A command specified in the image specification could not be invoked
    
5.  **Exit Code 127: File or directory not found**
    
    File or directory specified in the image specification was not found
    
6.  **Exit Code 128: Invalid Argument used on exit**
    
    Exit was triggered with an invalid exit code (valid codes are integers between 0-255)
    
7.  **Exit Code 134: Abnormal termination (SIGABRT)**
    
    The container aborted itself using the abort() function.
    
8.  **Exit Code 137: Immediate termination (SIGKILL)**
    
    Container was immediately terminated by the operating system via SIGKILL signal
    
9.  **Exit Code 139: Segmentation fault (SIGSEGV)**
    
    Container attempted to access memory that was not assigned to it and was terminated
    
10.  **Exit Code 143: Graceful termination (SIGTERM)**
     
     Container received warning that it was about to be terminated, then terminated
     
11.  **Exit Code 255: Exit Status Out of Range**
     
     Container exited, returning an exit code outside the acceptable range, meaning the cause of the error
     

**Next**

-   [Basic Commands](basic-commands/index.md) — the Linux commands used to inspect containers and their logs.
-   [Nomad Issues](nomad-issues/index.md) — when a container exits repeatedly under the orchestrator.
