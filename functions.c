

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>




char   *replaceAllsubstring (const char   *s   , const char  * oldW  , const char  *newW  )
{


    char   *result   = "\0" ;
   
    int i ,  cnt = 0 ;
    int newlen = strlen (newW ) ;
    int oldlen  = strlen (oldW ) ;
     

    for ( i = 0  ; s[i] != '\0'  ; i++ ) 
       {
               if(strstr(&s[i]  ,   oldW ) == &s[i]) 
                    {  cnt++ ;  i+= oldlen-1; }
       }
       int m =  abs(newlen - oldlen) ; 
       
     result   =  (char * ) malloc (  sizeof(char ) *  (i+cnt * m + 1) ) ;
     
     i = 0 ;   
     while (*s) {

            if( strstr(s,  oldW) == s   ) {
                   strcpy(&result [i] ,  newW)  ;
                     i+= newlen  ; 
                     s+= oldlen ;
                      } else  result[++i]  = *s++;
        }       
        result ='\0';

          return result ;
}




int main (int argc , const  char *argv [] ){


      printf("hello   React js avatar ");
      printf("npm i ");
      printf("npm run  dev");

  
} 
