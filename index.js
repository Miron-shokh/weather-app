import getArgs from './helpers/args.js'
import { getWeather, getIcons, getColor } from './services/api.service.js'
import {printError, printSuccess, printHelp, printWeather} from './services/log.service.js' 
import { saveKeyValue, TOKEN_DICTIONARY, getKeyValue } from './services/storage.service.js'

const saveToken = async token => {
    if (!token.length) {
        printError("Token doesn't exist")
        return
    }
    try {
        await saveKeyValue(TOKEN_DICTIONARY.token, token)
        printSuccess('Token was saved')
    } catch (error) {
        printError(error.message)
    }
}

const saveCity = async city => {
    if (!city.length) {
        printError("City doesn't exist")
        return
    }
    try {
        await saveKeyValue(TOKEN_DICTIONARY.city, city)
        printSuccess('City was saved')
    } catch (error) {
        printError(error.message)
    }
}

const getForcast = async () => {
    try {
    const city = process.env.CITY ?? (await getKeyValue(TOKEN_DICTIONARY.city))
    const response = await getWeather(city)
    printWeather(response, getIcons(response.weather[0].icon), getColor(response.sys.country))
    } catch (error) {
        if(error?.response?.status == 404) {
            printError('City Not Found')
        }else if(error?.response?.status == 401){
            printError('Invalid token')
        }else{
            printError(error.message)
        }
    }
}

 const startClI = () => {
    const args = getArgs(process.argv)
    if (args.h) {
      return  printHelp()
    }
    if (args.s) {
      return  saveCity(args.s)
    }
    if(args.t){
      return saveToken(args.t)
    }
      return getForcast()
 }
 
 startClI()
