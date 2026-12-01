using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Employee
{
    [ExcelDecimalValidator(0, ValidatorOperator.GreaterThan)]
    public decimal Salary { get; set; }
}
