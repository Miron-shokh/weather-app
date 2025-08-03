import chalk from 'chalk'
import dedent from 'dedent-js';

const printError = error => {
    console.log(chalk.bgRed('ERROR') + ' ' + error);
    
}

const printSuccess = message => {
    console.log(chalk.bgGreen('SUCCESS') + ' ' + message)
}

const printHelp = () => {
    console.log(dedent`
        ${chalk.bgCyan('HELP')}
        -s [CITY] to install city   
        -h for help
        -t [API_KEY] for saving token     
        `)
}

const printWeather = (response, icon, color) => {
    console.log(dedent`
        ${chalk.bgYellow('WEATHER')} City Weather ${response.name}
        ${icon} ${response.weather[0].description}
        Temprature: ${response.main.temp} (feels like: ${response.main.feels_like}) 
        Humidity: ${response.main.humidity}%
        Wind: ${response.wind.speed}
        Country: ${color} 
    `)
}

export {printError,printSuccess, printHelp, printWeather}