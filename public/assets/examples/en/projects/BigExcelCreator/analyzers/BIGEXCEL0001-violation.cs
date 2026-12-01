using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Employee
{
    [ExcelIntegerValidator(1, ValidatorOperator.GreaterThan)]
    [ExcelDecimalValidator(100.0, ValidatorOperator.LessThan)]
    public decimal Salary { get; set; }
}
