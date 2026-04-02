export const glossary: Record<string, string> = {
  TypeScript:
    "A typed superset of JavaScript that adds static type checking and compiles down to JavaScript.",
  "Node.js":
    "The JavaScript runtime many TypeScript backend applications execute on.",
  variable:
    "A named value container used to store data in a program.",
  object:
    "A grouped value made of related properties, commonly used to model backend records.",
  array:
    "An ordered collection of values, often used for lists of backend records.",
  class:
    "A blueprint for creating objects with shared state and behavior.",
  interface:
    "A TypeScript contract that describes the required shape of a value.",
  generic:
    "A reusable type pattern that preserves type information across different inputs.",
  union:
    "A type that can be one of several possible shapes or values.",
  narrowing:
    "TypeScript's process for determining which specific type is in use at a given point in the code.",
  encapsulation:
    "Protecting internal state behind controlled methods and access rules.",
  inheritance:
    "A class relationship where one class extends another to reuse shared behavior.",
  polymorphism:
    "The ability to use different implementations through a shared contract or shape.",
  module:
    "A file or grouped application unit. In TypeScript it often means code organized with exports and imports; in Nest it also means a class that groups controllers and providers.",
  "async/await":
    "JavaScript and TypeScript syntax for writing asynchronous code in a readable sequential style.",
  Express:
    "The default HTTP platform package Nest uses out of the box via @nestjs/platform-express.",
  NestFactory:
    "The factory used in main.ts to create and bootstrap a Nest application instance.",
  decorator:
    "Metadata syntax like @Controller() and @Injectable() that Nest uses to describe application structure.",
  provider:
    "An injectable class such as a service, repository, or helper that Nest resolves through dependency injection.",
  controller:
    "A class responsible for handling incoming requests and returning responses.",
  "dependency injection":
    "The pattern Nest uses to supply dependencies to classes rather than having classes construct them directly.",
  configuration:
    "The runtime settings that control how an application behaves across environments.",
  MVC:
    "A model-view-controller style application pattern where request handling and business logic are separated into clear roles.",
  DTO:
    "A data transfer object class that describes the shape and validation rules of incoming or outgoing data.",
  "request flow":
    "The path a request takes through middleware, guards, controllers, providers, and the response layer.",
  middleware:
    "Code that runs before the route handler and can inspect or modify the request-response cycle.",
  guard:
    "A request pipeline component that decides whether a request is allowed to reach a route handler.",
  pipe:
    "A request pipeline component used for transformation and validation of incoming data.",
  ValidationPipe:
    "Nest's built-in pipe for validating and transforming incoming payloads and route parameters.",
  interceptor:
    "A component that can wrap route execution to add logging, timing, caching, or response shaping behavior.",
  "exception filter":
    "A Nest abstraction for catching thrown exceptions and returning consistent error responses.",
  ConfigModule:
    "The Nest module from @nestjs/config that loads environment variables and exposes ConfigService.",
  ConfigService:
    "A provider used to read configuration values loaded through ConfigModule.",
  Passport:
    "A popular authentication library that Nest integrates through @nestjs/passport.",
  SwaggerModule:
    "The Nest OpenAPI helper used to generate a Swagger document and mount the docs UI.",
  OpenAPI:
    "A machine-readable API description format used by Swagger tooling and client generators.",
  whitelist:
    "A ValidationPipe option that strips properties not declared on a DTO.",
  transform:
    "A ValidationPipe capability that converts incoming values into the types your handlers expect.",
}

export function lookupGlossary(term: string): string | null {
  return glossary[term] || glossary[term.toLowerCase()] || null
}
