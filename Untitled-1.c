#include <stdio.h>
#include <stdio.h>
#include <signal.h>
#include <unisted.h>
#include <sys/wait.h>

int main(void)
{
    quickreplay("login-name: ");

}

char *quickreplay(char *prompt)
{
    void (*was)(int);
    int ntries;
    int i;
    char *answer;

    was=signal(SIGALRM, sig_catch);
    siginterrupt(SIGNALRM, FALSE);

    for(ntries =0; ntries<MAXIRIES; ntries++) {
        timed_out=FALSE;
        printf("\n%s>",prompt);
        fflush(stdout);

        alarm(TIMEOUT);
        for (i=0;i<LINESIZE; i++){
            if((myline[i]=getchar())<0)
                break;
            if(myline[i]=='\n'){
                myline[i]=0;
                break;
            }
        }
        alarm(0);

        if(!timed_out){
            printf("%S",myline);
            break;
        }
    }
    answer=myline;
    signal(SIGALRM,was);
    return (ntries==MAXTRIES ? ((char*)0):answer)
}
