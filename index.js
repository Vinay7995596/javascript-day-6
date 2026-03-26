//task 1

const task1 = 'navenn kumar';

const task1result = task1.toUpperCase().replace(' ', '_')

console.log(task1result);



//task 2


function task2word(email) {
    let isemail = false;

    if (email.includes('@') && email.endsWith('.com')) {
        isemail = true
    } else {
        isemail = false
    }

    return isemail

}

const task2 = task2word('vinay@gmail.com')

if (task2) {
    console.log('Valid Email');
    
} else {
    console.log('Invalid Email');
    
}



//task 3 


const task3 = "javascript is very powerful language"

const task3result = task3.split(' ')

console.log(task3result.length);



//task 4


const task4 = "python python developer"

const arraytask4 = task4.split(' ')

arraytask4[1] = 'javascript'

console.log(arraytask4);


//task 5



function ispassword(sendingpassword) {
    sendingpassword = sendingpassword.trim()


    if (sendingpassword.length <= 8) return false
    
    let hasupper = false;
    let lower = false;
    let number = false;

    for (let i = 0; i < sendingpassword.length; i++) {
        let charcode = sendingpassword.charCodeAt(i)
        if(charcode >= 65 && charcode <= 90) {
            hasupper = true
        } else if (charcode >= 97 && charcode <= 122) {
            lower = true
        } else if (charcode >= 48 && charcode <= 57) {
            number = true
        }
    }

    return hasupper && lower && number

}

const result = ispassword('PKNKNNEE333ddd')

if (result) {
    console.log('Password is Strong');
    
} else {
    console.log('Password is week');
    
}


//task 6

const task6 = 'hello';

const task6result = task6.split('').reverse().join('')

console.log(task6result);



//task 7

const newData = new Date()

newData.setFullYear(1998)
newData.setMonth(3)
newData.setDate(11)

let day = newData.getDay()

switch (day) {
    case  0: console.log('You were Born on Sunday'); break
    case  1: console.log('You were Born on Monday'); break
    case  2: console.log('You were Born on Tuesday'); break
    case  3: console.log('You were Born on Wednesday'); break
    case  4: console.log('You were Born on Thursday'); break
    case  5: console.log('You were Born on Friday'); break
    case  6: console.log('You were Born on Saturday'); break
    default:
        break;
}


//task 8


const settime = setInterval(() => {
    const task8date = new Date()
    console.log(`time is ${task8date.toLocaleTimeString()}`);
    
}, 1000)



//task 9

const task9date = new Date()

const anotherdate = new Date()

anotherdate.setFullYear(2000)

anotherdate.toLocaleDateString()

task9date.toLocaleDateString()

const difference = task9date - anotherdate

const task9result = Math.floor(difference / (1000 * 60 * 60 * 24))

console.log(task9result, 'days');




//task 10


function wordofcount(word) {

    let newObject = {}
    
    let totalarray = word.split('')

    for (let i = 0; i < totalarray.length; i++) {
        let char = totalarray[i];
        if(newObject[char]) {
            newObject[char] += 1
        } else {
            newObject[char] = 1
        }
    }

    return newObject
}


const task10 = wordofcount('javascript')

console.log(task10)