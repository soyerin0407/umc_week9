#include <stdio.h>
#include <stdio.h>
#include <signal.h>
#include <unisted.h>
#include <sys/wait.h>

void SignalHandler(int signo, siginfo_t *info, void *context)

timer_t timerid, oneshotTimer;

int main(void)
{
    struct sigaction sigact;
    sigemptset(&sigact, sa_mask);
    sigact.sa_flags=SA_SIGINFO;
    sigact.sa_sigaction = SignalHandler;
    
    if(sigaction(SIGE))
}