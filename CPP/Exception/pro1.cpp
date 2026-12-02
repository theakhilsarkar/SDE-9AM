#include <iostream>
using namespace std;

// exception = error
// 1. compile time exception / compiletime error
// 2. runtime exception / runtime error

// code -> compile (compiler) -> run(machine) -> output

// compile = syntax checking and code to machine code(binary code).
// run = code execute, task perform, result create

// Compiletime Error
// if any error occur(comes) during compile time process, its called compiletime exception.
// ex. syntax error
// ex. missing semicolon, same name variable, spelling mistake, missing library, missing brackets
// solution - syntax mistake resolve,recorrect

// Runtime Error
// if any error occur during runtime process, its called runtime exception.
// ex. Bugs
// ex. Google Map - red, orange, blue
// bugs -> van 150 mobile location bridge
// ex. age -> abcd

// Exception Handling - conditon and try,catch,throw

// try - block - write code where error can comes.
// throw - keyword - used to throw error
// catch - block - catch the error which throw by try block

int main()
{
    int age;
    cout << "Enter age : ";
    cin >> age;

    try
    {
        if (age == 0)
        {
            throw "Invalid Input !"; // its is return address of first character
        }

        if (age >= 100)
        {
            throw age;
        }

        if (age > 18)
        {
            cout << "you are eligible for vote !";
        }
        else
        {
            cout << "you are not eligible for vote !";
        }
    }
    catch (const char *err)
    {
        cout << err;
    }
    catch (...) // ... spread oprtator - its handle all type of error
    {
        cout << "Enter valid age !";
    }

    return 0;
}

// pointer
// array
// string/array address
// int a[5] = {1,2,3,4,5};
// a[0] =  4671224
// a[1] =  4671228
// a[3] =  4671232

// login -
//  email or password inccorect!