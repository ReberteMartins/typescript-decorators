function setAPIVersion (apiVersion: string) {
  return (constructor: any) => {
    return class extends constructor {
      version = apiVersion
    }
  }
}

@setAPIVersion('v1.0.1')
class API {}
console.log(new API)

@setAPIVersion('v1.0.2')
class Webhook {}
console.log(new Webhook)
