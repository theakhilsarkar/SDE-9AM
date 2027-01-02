#include <iostream>
using namespace std;

class LibraryItem
{

private:
    string title, author, duedate;
    int quantity, isbn_no;

protected:
    void setTitle(string title)
    {
        this->title = title;
    }
    void setAuthor(string author)
    {
        this->author = author;
    }
    void setDuedate(string duedate)
    {
        this->duedate = duedate;
    }
    void setQuantity(int quantity)
    {
        this->quantity = quantity;
    }
    void setIsbnNo(int isbn_no)
    {
        this->isbn_no = isbn_no;
    }

    string getTitle()
    {
        return this->title;
    }
    string getAuthor()
    {
        return this->author;
    }
    string getDuedate()
    {
        return this->duedate;
    }
    int getQuantity()
    {
        return this->quantity;
    }
    int getIsbnNo()
    {
        return this->isbn_no;
    }

    virtual void addItem() = 0;
    virtual void checkOut() = 0;
    virtual void returnItem() = 0;
    virtual void displayDetail() = 0;
};

class Book : public LibraryItem
{
private:
    string category;

public:
    void addItem()
    {
        string title, author, duedate, category;
        int quantity, isbn_no;

        cout << "Enter title - ";
        cin >> title;
        cout << "Enter Author - ";
        cin >> author;
        cout << "Enter due date - ";
        cin >> duedate;
        cout << "Enter category - ";
        cin >> category;
        cout << "Enter quantity - ";
        cin >> quantity;
        cout << "Enter isbn no - ";
        cin >> isbn_no;

        setTitle(title);
        setAuthor(author);
        setDuedate(duedate);
        setQuantity(quantity);
        setIsbnNo(isbn_no);
        this->category = category;
    }
    void checkOut()
    {
    }

    void returnItem()
    {
    }

    void displayDetail()
    {
        cout << endl;
        cout << "Title - " << getTitle() << endl;
        cout << "Author - " << getAuthor() << endl;
        cout << "Category - " << this->category << endl;
        cout << "Due Date - " << getDuedate() << endl;
        cout << "Quantity - " << getQuantity() << endl;
        cout << "ISBN No - " << getIsbnNo() << endl;
        cout << endl;
    }
};

class Magazine : public LibraryItem
{
private:
    string issueDate;

public:
    void addItem()
    {
        string title, author, duedate, issueDate;
        int quantity, isbn_no;

        cout << "Enter title - ";
        cin >> title;
        cout << "Enter Author - ";
        cin >> author;
        cout << "Enter due date - ";
        cin >> duedate;
        cout << "Enter issue date - ";
        cin >> issueDate;
        cout << "Enter quantity - ";
        cin >> quantity;
        cout << "Enter isbn no - ";
        cin >> isbn_no;

        setTitle(title);
        setAuthor(author);
        setDuedate(duedate);
        setQuantity(quantity);
        setIsbnNo(isbn_no);
        this->issueDate = issueDate;
    }
    void checkOut()
    {
    }

    void returnItem()
    {
    }

    void displayDetail()
    {
        cout << endl;
        cout << "Title - " << getTitle() << endl;
        cout << "Author - " << getAuthor() << endl;
        cout << "Issue Date - " << this->issueDate << endl;
        cout << "Due Date - " << getDuedate() << endl;
        cout << "Quantity - " << getQuantity() << endl;
        cout << "ISBN No - " << getIsbnNo() << endl;
        cout << endl;
    }
};

class DVD : public LibraryItem
{
private:
    string duration;

public:
    void addItem()
    {
        string title, author, duedate, duration;
        int quantity, isbn_no;

        cout << "Enter title - ";
        cin >> title;
        cout << "Enter Author - ";
        cin >> author;
        cout << "Enter due date - ";
        cin >> duedate;
        cout << "Enter duration - ";
        cin >> duration;
        cout << "Enter quantity - ";
        cin >> quantity;
        cout << "Enter isbn no - ";
        cin >> isbn_no;

        setTitle(title);
        setAuthor(author);
        setDuedate(duedate);
        setQuantity(quantity);
        setIsbnNo(isbn_no);
        this->duration = duration;
    }
    void checkOut()
    {
    }

    void returnItem()
    {
    }

    void displayDetail()
    {
        cout << endl;
        cout << "Title - " << getTitle() << endl;
        cout << "Author - " << getAuthor() << endl;
        cout << "Duration - " << this->duration << endl;
        cout << "Due Date - " << getDuedate() << endl;
        cout << "Quantity - " << getQuantity() << endl;
        cout << "ISBN No - " << getIsbnNo() << endl;
        cout << endl;
    }
};

class LibraryManagementSystem
{
public:
    Book b1;
    Magazine m1;
    DVD d1;
};

int main()
{
    LibraryManagementSystem system;

    system.b1.addItem();
    system.b1.displayDetail();

    return 0;
}