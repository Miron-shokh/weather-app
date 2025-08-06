import axios from 'axios'
import { getKeyValue, TOKEN_DICTIONARY } from './storage.service.js'
import chalk from 'chalk'

const getIcons = (icon) =>{
    switch (icon.slice(0, -1)) {
        case '01':
            return '🔆'
         case '02':
            return '🌤'
         case '03':
            return '🍃'
         case '04':
            return '🍂'
         case '09':
            return '🌧'
         case '10':
            return '🌦'
         case '11':
            return '🌨'
         case '13':
            return '❄'
         case '50':
            return '🌫'

    }
}

const getColor = (color) => {
    switch(color) {
        case 'CN':
            return `${chalk.bgRedBright('CN')}.`
        case 'UZ':
            return `${chalk.bgCyanBright('UZ')}.`
        case 'US':
            return `${chalk.bgMagentaBright('US')}.`
        case 'JP':
            return `${chalk.bgWhiteBright('JP')}.`
        case 'AE':
            return `${chalk.bgBlackBright('AE')}.`
        case 'KR':
            return `${chalk.bgGrey('KR')}.`
    }
}

const getWeather = async city => {
    const token = process.env.TOKEN ?? (await getKeyValue(TOKEN_DICTIONARY.token))
    if (!token){
        throw new Error("API doesn't exist, -t [API_KEY] for saving token")
    }

    const {data} = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
            q: city,
            appid: token,
            lang: 'en',
            units: 'metric',
        }
    })
    return data

}

export {getWeather, getIcons, getColor}