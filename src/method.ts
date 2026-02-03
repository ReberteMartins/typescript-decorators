function Get (url:string) {
  return (target: any, key: string, descriptor: PropertyDescriptor) => {
    // console.log(url, target, key, descriptor)
    // console.log(descriptor.value)
    const originalMethod = descriptor.value

    const currentUrl = '/contato'

    if (url === currentUrl) {
      originalMethod.apply()
    }
  }
}

class HomeController {
  @Get('/')
  public index() {
    console.log('HomeController@index')
  }

  @Get('/contato')
  public contato() {
    console.log('HomeController@contato')
  }

}

(new HomeController)
